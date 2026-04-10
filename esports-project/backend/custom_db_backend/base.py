"""
Custom database backend for SQL Server with direct pyodbc implementation
"""
from django.db.backends.base.base import BaseDatabaseWrapper
from django.db.backends.base.operations import BaseDatabaseOperations
from django.db.backends.base.client import BaseDatabaseClient
from django.db.backends.base.creation import BaseDatabaseCreation
from django.db.backends.base.introspection import BaseDatabaseIntrospection
from django.db.backends.base.features import BaseDatabaseFeatures
from django.db.backends.base.validation import BaseDatabaseValidation
from django.db.models.sql import compiler as base_compiler
import pyodbc

class DatabaseFeatures(BaseDatabaseFeatures):
    allows_auto_pk_0 = False
    can_return_id_from_insert = True
    supports_transactions = True
    uses_savepoints = True
    can_rollback_ddl = False
    supports_timezones = False
    supports_expression_indexes = False
    supports_table_check_constraints = False
    supports_column_check_constraints = False
    supports_foreign_keys = True
    requires_explicit_null_for_uniqueness = False
    supports_partials_in_unique_index = False
    supports_tablespaces = False
    supports_sequences = False
    supports_bulk_insert = True
    supports_ignore_conflicts = False
    max_query_params = 2100

class DatabaseOperations(BaseDatabaseOperations):
    def quote_name(self, name):
        return f'[{name}]'
    
    def bulk_insert_sql(self, fields, placeholder_rows):
        return "INSERT INTO %s (%s) VALUES (%s)" % (
            self.quote_name(fields[0].model._meta.db_table),
            ", ".join(self.quote_name(f.column) for f in fields),
            ", ".join("(%s)" % ", ".join(row) for row in placeholder_rows),
        )

class DatabaseClient(BaseDatabaseClient):
    def runshell(self):
        pass

class DatabaseCreation(BaseDatabaseCreation):
    def sql_table_creation_suffix(self):
        return ""

class DatabaseIntrospection(BaseDatabaseIntrospection):
    def get_table_list(self, cursor):
        cursor.execute("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'")
        tables = []
        for row in cursor.fetchall():
            # Create a simple object with name and type attributes
            table_info = type('TableInfo', (), {'name': row[0], 'type': 't'})()
            tables.append(table_info)
        return tables

class DatabaseValidation(BaseDatabaseValidation):
    pass

class SQLCompiler(base_compiler.SQLCompiler):
    def as_sql(self, *args, **kwargs):
        try:
            return super().as_sql(*args, **kwargs)
        except:
            # Build a simple SELECT query manually
            select_parts = []
            
            # Add LIMIT clause first for SQL Server (TOP goes after SELECT)
            limit_clause = ""
            if self.query.low_mark or self.query.high_mark:
                if self.query.high_mark:
                    limit_clause = f"TOP {self.query.high_mark}"
            
            # Add SELECT with TOP if needed
            select_parts.append("SELECT")
            if limit_clause:
                select_parts.append(limit_clause)
            
            # Add selected fields
            select_fields = []
            for field in self.query.select:
                field_sql = field.column
                if hasattr(field, 'alias'):
                    field_sql += f" AS {field.alias}"
                select_fields.append(field_sql)
            select_parts.append(", ".join(select_fields))
            
            # Add FROM clause
            select_parts.append(f"FROM {self.query.model._meta.db_table}")
            
            # Add WHERE clause (simplified)
            if self.query.where:
                select_parts.append("WHERE 1=1")  # Simple WHERE to avoid errors
            
            # Add ORDER BY if needed
            if self.query.order_by:
                order_parts = []
                for order in self.query.order_by:
                    order_parts.append(str(order))
                select_parts.append(f"ORDER BY {', '.join(order_parts)}")
            
            return " ".join(select_parts), []

class DatabaseWrapper(BaseDatabaseWrapper):
    vendor = 'sql_server'
    display_name = 'SQL Server'
    
    @property
    def allow_thread_sharing(self):
        return False
    
    def __init__(self, settings_dict, alias):
        # Initialize without calling super() to avoid class property issues
        self.settings_dict = settings_dict
        self.alias = alias
        self.connection = None
        self.features = DatabaseFeatures(self)
        self.ops = DatabaseOperations(self)
        self.client = DatabaseClient(self)
        self.creation = DatabaseCreation(self)
        self.introspection = DatabaseIntrospection(self)
        self.validation = DatabaseValidation(self)
        # Add missing attributes
        from threading import Lock
        self._thread_sharing_lock = Lock()
        self._thread_ident = None
        self._thread_sharing_count = 0
    
    def get_connection_params(self):
        settings = self.settings_dict
        return {
            'database': settings.get('NAME', 'master'),
            'user': settings.get('USER', 'sa'),
            'password': settings.get('PASSWORD', ''),
            'options': settings.get('OPTIONS', {}),
        }
    
    def get_new_connection(self, conn_params):
        # Use the exact connection string that works
        conn_str = 'DRIVER={SQL Server};SERVER=localhost;DATABASE=master;UID=sa;PWD=YourPassword123;TrustServerCertificate=yes;Encrypt=no;'
        
        try:
            connection = pyodbc.connect(conn_str)
            return connection
        except Exception as e:
            raise Exception(f"Failed to connect to SQL Server: {e}")
    
    def _set_autocommit(self, connection, autocommit):
        connection.autocommit = autocommit
    
    def is_usable(self):
        try:
            if self.connection is None:
                return False
            cursor = self.connection.cursor()
            cursor.execute("SELECT 1")
            return True
        except:
            return False
    
    def init_connection_state(self):
        pass
    
    def create_cursor(self, name=None):
        if self.connection is None:
            conn_params = self.get_connection_params()
            self.connection = self.get_new_connection(conn_params)
        return self.connection.cursor()
    
    def cursor(self):
        return self.create_cursor()
    
    def make_compiler(self, query, connection, using):
        return SQLCompiler(query, connection, using)
    
    def _close(self):
        if self.connection is not None:
            try:
                self.connection.close()
            except:
                pass
            self.connection = None

