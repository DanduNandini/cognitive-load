"""
Data Processor Module
Handles data loading, validation, and preprocessing.
"""

import pandas as pd
import numpy as np
from typing import Union, Optional, Tuple
from io import StringIO, BytesIO


class DataProcessor:
    """
    Processes and validates data for cognitive load analysis.
    """
    
    @staticmethod
    def load_data(uploaded_file) -> Optional[pd.DataFrame]:
        """
        Load data from uploaded file (CSV or Excel).
        
        Args:
            uploaded_file: Streamlit uploaded file object
        
        Returns:
            DataFrame or None if loading fails
        """
        try:
            if uploaded_file.name.endswith('.csv'):
                data = pd.read_csv(uploaded_file)
            elif uploaded_file.name.endswith(('.xlsx', '.xls')):
                data = pd.read_excel(uploaded_file)
            else:
                return None
            
            # Basic validation
            if len(data) == 0 or len(data.columns) == 0:
                return None
            
            return data
        
        except Exception as e:
            print(f"Error loading file: {e}")
            return None
    
    @staticmethod
    def validate_data(data: pd.DataFrame) -> Tuple[bool, str]:
        """
        Validate data structure and content.
        
        Args:
            data: DataFrame to validate
        
        Returns:
            Tuple of (is_valid, message)
        """
        
        if data is None or len(data) == 0:
            return False, "Dataset is empty"
        
        if len(data.columns) == 0:
            return False, "No columns found"
        
        # Check for all null columns
        null_cols = data.columns[data.isnull().all()].tolist()
        if null_cols:
            return False, f"Columns with all null values: {', '.join(null_cols)}"
        
        return True, "Data is valid"
    
    @staticmethod
    def clean_data(data: pd.DataFrame) -> pd.DataFrame:
        """
        Clean and preprocess data.
        
        Args:
            data: Raw DataFrame
        
        Returns:
            Cleaned DataFrame
        """
        
        # Remove completely null columns
        data = data.dropna(axis=1, how='all')
        
        # Remove duplicate rows
        data = data.drop_duplicates()
        
        # Fill NaN with appropriate values
        for col in data.select_dtypes(include=[np.number]).columns:
            data[col].fillna(data[col].mean(), inplace=True)
        
        for col in data.select_dtypes(include=['object']).columns:
            data[col].fillna('Unknown', inplace=True)
        
        return data
    
    @staticmethod
    def get_summary_statistics(data: pd.DataFrame) -> pd.DataFrame:
        """
        Generate summary statistics for numeric columns.
        
        Args:
            data: DataFrame
        
        Returns:
            Summary statistics DataFrame
        """
        
        numeric_data = data.select_dtypes(include=[np.number])
        
        if len(numeric_data.columns) == 0:
            return pd.DataFrame()
        
        summary = numeric_data.describe().T
        return summary
    
    @staticmethod
    def get_data_profile(data: pd.DataFrame) -> dict:
        """
        Get detailed data profile information.
        
        Args:
            data: DataFrame
        
        Returns:
            Dictionary with profile information
        """
        
        numeric_cols = data.select_dtypes(include=[np.number]).columns.tolist()
        categorical_cols = data.select_dtypes(include=['object']).columns.tolist()
        
        profile = {
            'total_rows': len(data),
            'total_columns': len(data.columns),
            'numeric_columns': len(numeric_cols),
            'categorical_columns': len(categorical_cols),
            'memory_usage_mb': data.memory_usage(deep=True).sum() / 1024**2,
            'missing_values': data.isnull().sum().to_dict(),
            'missing_percentage': (data.isnull().sum() / len(data) * 100).to_dict(),
            'duplicate_rows': data.duplicated().sum(),
            'numeric_column_names': numeric_cols,
            'categorical_column_names': categorical_cols,
        }
        
        return profile
    
    @staticmethod
    def filter_data(
        data: pd.DataFrame,
        column: str,
        min_val: Optional[float] = None,
        max_val: Optional[float] = None
    ) -> pd.DataFrame:
        """
        Filter data based on column value range.
        
        Args:
            data: DataFrame
            column: Column name to filter
            min_val: Minimum value
            max_val: Maximum value
        
        Returns:
            Filtered DataFrame
        """
        
        filtered = data.copy()
        
        if column not in filtered.columns:
            return filtered
        
        if min_val is not None:
            filtered = filtered[filtered[column] >= min_val]
        
        if max_val is not None:
            filtered = filtered[filtered[column] <= max_val]
        
        return filtered
    
    @staticmethod
    def aggregate_data(
        data: pd.DataFrame,
        group_by: Optional[list] = None,
        aggregations: Optional[dict] = None
    ) -> pd.DataFrame:
        """
        Aggregate data by grouping columns.
        
        Args:
            data: DataFrame
            group_by: List of columns to group by
            aggregations: Dictionary of aggregation functions
        
        Returns:
            Aggregated DataFrame
        """
        
        if group_by is None or len(group_by) == 0:
            return data
        
        if aggregations is None:
            # Default aggregations
            numeric_cols = data.select_dtypes(include=[np.number]).columns.tolist()
            aggregations = {col: 'mean' for col in numeric_cols}
        
        try:
            aggregated = data.groupby(group_by).agg(aggregations).reset_index()
            return aggregated
        except Exception as e:
            print(f"Error aggregating data: {e}")
            return data
    
    @staticmethod
    def create_sample_dataset() -> pd.DataFrame:
        """
        Create a sample dataset for testing.
        
        Returns:
            Sample DataFrame
        """
        
        np.random.seed(42)
        n_rows = 100
        
        data = {
            'Product_ID': range(1, n_rows + 1),
            'Sales': np.random.randint(1000, 10000, n_rows),
            'Quantity': np.random.randint(10, 500, n_rows),
            'Revenue': np.random.randint(5000, 50000, n_rows),
            'Customer_Satisfaction': np.random.uniform(1, 5, n_rows),
            'Response_Time_ms': np.random.randint(100, 5000, n_rows),
            'Conversion_Rate': np.random.uniform(0.01, 0.5, n_rows),
            'Error_Rate': np.random.uniform(0, 0.1, n_rows),
        }
        
        return pd.DataFrame(data)
    
    @staticmethod
    def export_data(data: pd.DataFrame, format: str = 'csv') -> bytes:
        """
        Export data to file format.
        
        Args:
            data: DataFrame to export
            format: 'csv' or 'excel'
        
        Returns:
            Bytes of exported file
        """
        
        if format == 'csv':
            return data.to_csv(index=False).encode('utf-8')
        elif format == 'excel':
            output = BytesIO()
            with pd.ExcelWriter(output, engine='openpyxl') as writer:
                data.to_excel(writer, index=False)
            return output.getvalue()
        else:
            return None
