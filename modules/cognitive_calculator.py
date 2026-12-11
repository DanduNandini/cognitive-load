"""
Cognitive Load Calculator Module
Calculates various metrics related to data complexity and cognitive burden.
"""

import numpy as np
import pandas as pd
from typing import Dict, Any, Tuple


class CognitiveLoadCalculator:
    """
    Calculates cognitive load metrics for datasets and visualizations.
    
    Metrics Computed:
    - Cognitive Load Score (0-100)
    - Effort Score (1-10)
    - Complexity Index (0-100)
    - Processing Time (ms per record)
    - Error Propensity (%)
    - Information Density
    """
    
    def __init__(self):
        """Initialize calculator with default parameters."""
        self.qualitative_scale = {
            'low': (0, 30),
            'medium': (31, 60),
            'high': (61, 100)
        }
    
    def calculate_metrics(
        self,
        data: pd.DataFrame,
        viz_type: str = 'bar',
        threshold: int = 70
    ) -> Dict[str, float]:
        """
        Calculate cognitive load metrics for a dataset.
        
        Args:
            data: DataFrame to analyze
            viz_type: Type of visualization ('bar', 'line', 'pie', 'scatter', 'heatmap')
            threshold: Cognitive load threshold for flagging
        
        Returns:
            Dictionary containing all cognitive load metrics
        """
        
        # Base complexity metrics
        num_rows = len(data)
        num_cols = len(data.columns)
        num_numeric = len(data.select_dtypes(include=[np.number]).columns)
        
        # 1. Calculate Complexity Index
        complexity_index = self._calculate_complexity_index(data)
        
        # 2. Calculate Information Density
        information_density = self._calculate_information_density(data, num_rows, num_cols)
        
        # 3. Calculate Processing Time
        processing_time_ms = self._calculate_processing_time(
            num_rows, num_cols, num_numeric, viz_type
        )
        
        # 4. Calculate Error Propensity
        error_propensity = self._calculate_error_propensity(
            data, complexity_index, num_cols, viz_type
        )
        
        # 5. Calculate Cognitive Load Score
        cognitive_load_score = self._calculate_cognitive_load_score(
            complexity_index, information_density, processing_time_ms,
            error_propensity, num_cols, viz_type
        )
        
        # 6. Calculate Effort Score
        effort_score = self._calculate_effort_score(cognitive_load_score, complexity_index)
        
        return {
            'cognitive_load_score': cognitive_load_score,
            'effort_score': effort_score,
            'complexity_index': complexity_index,
            'processing_time_ms': processing_time_ms,
            'error_propensity': error_propensity,
            'information_density': information_density,
            'qualitative_rating': self._get_qualitative_rating(cognitive_load_score),
            'effort_rating': self._get_effort_rating(effort_score),
            'data_shape': (num_rows, num_cols),
            'numeric_columns': num_numeric
        }
    
    def _calculate_complexity_index(self, data: pd.DataFrame) -> float:
        """
        Calculate data complexity index based on:
        - Number of columns
        - Data type variety
        - Missing values
        - Statistical variance
        """
        num_cols = len(data.columns)
        
        # Data type variety score
        dtypes = data.dtypes.nunique()
        dtype_score = min(dtypes / len(data.columns) * 100, 100)
        
        # Missing data score
        missing_pct = (data.isnull().sum().sum() / (len(data) * len(data.columns))) * 100
        missing_score = min(missing_pct, 100)
        
        # Variance score for numeric columns
        numeric_data = data.select_dtypes(include=[np.number])
        variance_score = 0
        if len(numeric_data.columns) > 0:
            variances = numeric_data.var()
            variance_score = min(variances.mean() / numeric_data.std().mean() * 10, 100)
        
        # Weighted complexity
        complexity = (dtype_score * 0.3 + missing_score * 0.2 + variance_score * 0.2 + num_cols * 2) / 3
        
        return min(complexity, 100)
    
    def _calculate_information_density(
        self, data: pd.DataFrame, num_rows: int, num_cols: int
    ) -> float:
        """
        Calculate information density (info units per visual element).
        Lower is better for cognitive load.
        """
        # Calculate unique value ratio per column
        unique_ratios = []
        for col in data.columns:
            unique_count = data[col].nunique()
            unique_ratios.append(unique_count / num_rows)
        
        avg_unique_ratio = np.mean(unique_ratios)
        
        # Information density formula
        density = (num_cols * avg_unique_ratio * num_rows) / 1000
        
        return min(density, 100)
    
    def _calculate_processing_time(
        self, num_rows: int, num_cols: int, num_numeric: int, viz_type: str
    ) -> float:
        """
        Estimate processing time (ms per record) based on data characteristics.
        """
        # Base time per record
        base_time = 20  # ms
        
        # Column factor
        col_factor = num_cols * 5
        
        # Visualization complexity factor
        viz_factors = {
            'bar': 1.0,
            'line': 1.2,
            'pie': 1.5,      # More complex
            'scatter': 1.3,
            'heatmap': 2.0,  # Most complex
            'histogram': 0.8  # Simpler
        }
        viz_factor = viz_factors.get(viz_type, 1.0)
        
        # Data size factor (logarithmic)
        size_factor = np.log(max(num_rows, 2)) * 0.5
        
        processing_time = base_time + col_factor + size_factor
        processing_time *= viz_factor
        
        return max(processing_time, 10)
    
    def _calculate_error_propensity(
        self, data: pd.DataFrame, complexity: float, num_cols: int, viz_type: str
    ) -> float:
        """
        Calculate likelihood of user error or misinterpretation.
        Based on complexity, missing data, and visualization type.
        """
        # Base error rate from complexity
        error_rate = complexity * 0.5
        
        # Missing data impact
        missing_pct = (data.isnull().sum().sum() / (len(data) * len(data.columns))) * 100
        error_rate += missing_pct * 0.3
        
        # Column number impact (more columns = higher error)
        error_rate += num_cols * 1.5
        
        # Visualization type impact
        viz_error_factors = {
            'bar': 1.0,
            'line': 1.2,
            'pie': 1.8,       # Hard to interpret
            'scatter': 1.3,
            'heatmap': 1.6,
            'histogram': 0.9  # Easier to interpret
        }
        viz_factor = viz_error_factors.get(viz_type, 1.0)
        error_rate *= viz_factor
        
        return min(error_rate, 100)
    
    def _calculate_cognitive_load_score(
        self, complexity: float, density: float, processing_time: float,
        error_propensity: float, num_cols: int, viz_type: str
    ) -> float:
        """
        Calculate overall cognitive load score (0-100).
        Weighted combination of all factors.
        """
        # Normalize inputs
        processing_time_norm = min(processing_time / 500 * 100, 100)
        
        # Weighted calculation
        score = (
            complexity * 0.25 +
            density * 0.15 +
            processing_time_norm * 0.20 +
            error_propensity * 0.30 +
            (num_cols / 20 * 100) * 0.10
        )
        
        return min(score, 100)
    
    def _calculate_effort_score(self, load_score: float, complexity: float) -> float:
        """
        Calculate effort score on 1-10 scale.
        Conversion from cognitive load score.
        """
        # Convert 0-100 scale to 1-10 scale
        effort = 1 + (load_score / 100) * 9
        
        # Adjust for complexity
        complexity_adjustment = complexity / 100 * 0.5
        effort = effort * (1 + complexity_adjustment)
        
        return min(effort, 10)
    
    def _get_qualitative_rating(self, score: float) -> str:
        """Get qualitative rating for cognitive load score."""
        if score <= 30:
            return "Low"
        elif score <= 60:
            return "Medium"
        else:
            return "High"
    
    def _get_effort_rating(self, score: float) -> str:
        """Get qualitative rating for effort score."""
        if score <= 3:
            return "Minimal"
        elif score <= 7:
            return "Moderate"
        else:
            return "Intense"
    
    def optimize_metrics(self, metrics_before: Dict[str, float]) -> Dict[str, float]:
        """
        Calculate optimized metrics after applying best practices.
        Assumes 35% improvement from optimization.
        
        Args:
            metrics_before: Original metrics dictionary
        
        Returns:
            Optimized metrics dictionary
        """
        optimization_factor = 0.35
        
        return {
            'cognitive_load_score': metrics_before['cognitive_load_score'] * (1 - optimization_factor),
            'effort_score': metrics_before['effort_score'] * (1 - optimization_factor * 0.8),
            'complexity_index': metrics_before['complexity_index'] * (1 - optimization_factor),
            'processing_time_ms': metrics_before['processing_time_ms'] * (1 - optimization_factor * 0.6),
            'error_propensity': metrics_before['error_propensity'] * (1 - optimization_factor),
            'information_density': metrics_before['information_density'] * (1 - optimization_factor * 0.5),
            'qualitative_rating': self._get_qualitative_rating(
                metrics_before['cognitive_load_score'] * (1 - optimization_factor)
            ),
            'effort_rating': self._get_effort_rating(
                metrics_before['effort_score'] * (1 - optimization_factor * 0.8)
            ),
            'data_shape': metrics_before['data_shape'],
            'numeric_columns': metrics_before['numeric_columns']
        }
    
    def calculate_comparison_metrics(
        self, metrics_before: Dict[str, float], metrics_after: Dict[str, float]
    ) -> Dict[str, float]:
        """
        Calculate improvement metrics between before and after scenarios.
        """
        improvements = {}
        
        for key in metrics_before.keys():
            if isinstance(metrics_before[key], (int, float)) and isinstance(metrics_after[key], (int, float)):
                before_val = metrics_before[key]
                after_val = metrics_after[key]
                
                if before_val != 0:
                    improvement_pct = ((before_val - after_val) / before_val) * 100
                    improvements[f"{key}_improvement_pct"] = improvement_pct
                    improvements[f"{key}_improvement_value"] = before_val - after_val
        
        return improvements
