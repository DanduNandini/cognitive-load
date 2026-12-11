"""
Visualization Engine Module
Creates interactive charts and visualizations using Plotly.
"""

import numpy as np
import pandas as pd
import plotly.graph_objects as go
import plotly.express as px
from plotly.subplots import make_subplots
from typing import Optional, List


class VisualizationEngine:
    """
    Engine for creating various data visualizations with optimized cognitive load.
    Supports multiple chart types with color-blind friendly palettes.
    """
    
    # Color palettes
    COLORS_VIBRANT = [
        '#3b82f6',  # Blue
        '#ef4444',  # Red
        '#10b981',  # Green
        '#f59e0b',  # Amber
        '#8b5cf6',  # Purple
        '#ec4899',  # Pink
        '#06b6d4',  # Cyan
        '#f97316',  # Orange
    ]
    
    COLORS_OPTIMIZED = [
        '#0ea5e9',  # Sky Blue
        '#06b6d4',  # Cyan
        '#10b981',  # Green
        '#34d399',  # Emerald
        '#6ee7b7',  # Teal
        '#a7f3d0',  # Mint
    ]
    
    def __init__(self):
        """Initialize visualization engine."""
        self.default_template = 'plotly_white'
        self.height = 450
        self.margin = dict(l=50, r=50, t=80, b=50)
    
    def create_visualization(
        self,
        data: pd.DataFrame,
        viz_type: str = 'bar',
        title: str = 'Data Visualization',
        color_scheme: str = 'vibrant',
        subset_cols: Optional[List[str]] = None
    ) -> go.Figure:
        """
        Create an interactive visualization based on data and type.
        
        Args:
            data: DataFrame to visualize
            viz_type: Type of visualization ('bar', 'line', 'pie', 'scatter', 'heatmap', 'histogram')
            title: Chart title
            color_scheme: Color palette ('vibrant' or 'optimized')
            subset_cols: Specific columns to visualize
        
        Returns:
            Plotly figure object
        """
        
        # Select color palette
        colors = self.COLORS_VIBRANT if color_scheme == 'vibrant' else self.COLORS_OPTIMIZED
        
        # Get numeric columns for visualization
        numeric_cols = data.select_dtypes(include=[np.number]).columns.tolist()
        if subset_cols:
            numeric_cols = [col for col in subset_cols if col in numeric_cols]
        
        if not numeric_cols:
            return self._create_empty_chart(title)
        
        # Route to appropriate visualization
        viz_methods = {
            'bar': self._create_bar_chart,
            'line': self._create_line_chart,
            'pie': self._create_pie_chart,
            'scatter': self._create_scatter_chart,
            'heatmap': self._create_heatmap,
            'histogram': self._create_histogram
        }
        
        method = viz_methods.get(viz_type, self._create_bar_chart)
        fig = method(data, numeric_cols, colors, title)
        
        return fig
    
    def _create_bar_chart(
        self, data: pd.DataFrame, columns: List[str], colors: List[str], title: str
    ) -> go.Figure:
        """Create a bar chart with summary statistics."""
        
        # Calculate summary statistics
        summary_data = data[columns].agg(['min', 'mean', 'max']).T
        summary_data = summary_data.reset_index()
        summary_data.columns = ['Column', 'Min', 'Mean', 'Max']
        
        fig = go.Figure()
        
        fig.add_trace(go.Bar(
            x=summary_data['Column'],
            y=summary_data['Min'],
            name='Min',
            marker=dict(color=colors[0]),
            opacity=0.7
        ))
        
        fig.add_trace(go.Bar(
            x=summary_data['Column'],
            y=summary_data['Mean'],
            name='Mean',
            marker=dict(color=colors[1]),
            opacity=0.7
        ))
        
        fig.add_trace(go.Bar(
            x=summary_data['Column'],
            y=summary_data['Max'],
            name='Max',
            marker=dict(color=colors[2]),
            opacity=0.7
        ))
        
        fig.update_layout(
            title=dict(text=title, font=dict(size=18, color='#1f2937')),
            xaxis_title='Columns',
            yaxis_title='Values',
            barmode='group',
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            hovermode='x unified',
            font=dict(size=11)
        )
        
        return fig
    
    def _create_line_chart(
        self, data: pd.DataFrame, columns: List[str], colors: List[str], title: str
    ) -> go.Figure:
        """Create a line chart showing trends."""
        
        fig = go.Figure()
        
        # Plot each column as a line
        for idx, col in enumerate(columns[:6]):  # Limit to 6 lines for clarity
            fig.add_trace(go.Scatter(
                y=data[col],
                mode='lines+markers',
                name=col,
                line=dict(color=colors[idx % len(colors)], width=2),
                marker=dict(size=5),
                hovertemplate='<b>' + col + '</b><br>Index: %{x}<br>Value: %{y}<extra></extra>'
            ))
        
        fig.update_layout(
            title=dict(text=title, font=dict(size=18, color='#1f2937')),
            xaxis_title='Record Index',
            yaxis_title='Values',
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            hovermode='x unified',
            font=dict(size=11)
        )
        
        return fig
    
    def _create_pie_chart(
        self, data: pd.DataFrame, columns: List[str], colors: List[str], title: str
    ) -> go.Figure:
        """Create a pie chart from aggregated data."""
        
        # Use first numeric column
        col = columns[0] if columns else None
        if col is None:
            return self._create_empty_chart(title)
        
        # Aggregate if too many values
        if len(data) > 20:
            plot_data = data[col].nlargest(10)
            labels = [f"Top {i+1}" for i in range(len(plot_data))]
        else:
            plot_data = data[col]
            labels = [f"Item {i+1}" for i in range(len(plot_data))]
        
        fig = go.Figure(data=[go.Pie(
            labels=labels,
            values=plot_data.values,
            marker=dict(colors=colors),
            hovertemplate='<b>%{label}</b><br>Value: %{value}<br>Percentage: %{percent}<extra></extra>'
        )])
        
        fig.update_layout(
            title=dict(text=title, font=dict(size=18, color='#1f2937')),
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            font=dict(size=11)
        )
        
        return fig
    
    def _create_scatter_chart(
        self, data: pd.DataFrame, columns: List[str], colors: List[str], title: str
    ) -> go.Figure:
        """Create a scatter plot."""
        
        if len(columns) < 2:
            return self._create_empty_chart(title)
        
        x_col = columns[0]
        y_col = columns[1]
        size_col = columns[2] if len(columns) > 2 else None
        
        fig = go.Figure()
        
        if size_col:
            fig.add_trace(go.Scatter(
                x=data[x_col],
                y=data[y_col],
                mode='markers',
                marker=dict(
                    size=data[size_col] / data[size_col].max() * 15,
                    color=colors[0],
                    opacity=0.6,
                    line=dict(color='white', width=1)
                ),
                text=[f"X: {x:.2f}<br>Y: {y:.2f}" for x, y in zip(data[x_col], data[y_col])],
                hovertemplate='<b>Data Point</b><br>%{text}<extra></extra>'
            ))
        else:
            fig.add_trace(go.Scatter(
                x=data[x_col],
                y=data[y_col],
                mode='markers',
                marker=dict(
                    size=8,
                    color=colors[0],
                    opacity=0.6,
                    line=dict(color='white', width=1)
                ),
                hovertemplate='<b>Data Point</b><br>X: %{x}<br>Y: %{y}<extra></extra>'
            ))
        
        fig.update_layout(
            title=dict(text=title, font=dict(size=18, color='#1f2937')),
            xaxis_title=x_col,
            yaxis_title=y_col,
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            hovermode='closest',
            font=dict(size=11)
        )
        
        return fig
    
    def _create_heatmap(
        self, data: pd.DataFrame, columns: List[str], colors: List[str], title: str
    ) -> go.Figure:
        """Create a correlation heatmap."""
        
        numeric_data = data[columns].head(50)  # Limit rows for heatmap
        
        # Calculate correlation if multiple columns
        if len(columns) > 1:
            corr_matrix = numeric_data.corr()
            fig = go.Figure(data=go.Heatmap(
                z=corr_matrix.values,
                x=corr_matrix.columns,
                y=corr_matrix.columns,
                colorscale='RdBu',
                zmid=0,
                hovertemplate='<b>%{x} vs %{y}</b><br>Correlation: %{z:.2f}<extra></extra>'
            ))
        else:
            # Single column heatmap
            matrix = numeric_data.values.reshape(-1, 1)
            fig = go.Figure(data=go.Heatmap(
                z=matrix.T,
                x=list(range(matrix.shape[0])),
                y=[columns[0]],
                colorscale='Viridis',
                hovertemplate='<b>Index: %{x}</b><br>Value: %{z:.2f}<extra></extra>'
            ))
        
        fig.update_layout(
            title=dict(text=title, font=dict(size=18, color='#1f2937')),
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            font=dict(size=11)
        )
        
        return fig
    
    def _create_histogram(
        self, data: pd.DataFrame, columns: List[str], colors: List[str], title: str
    ) -> go.Figure:
        """Create histograms for distribution analysis."""
        
        fig = go.Figure()
        
        # Create histogram for each column
        for idx, col in enumerate(columns[:4]):  # Limit to 4 columns
            fig.add_trace(go.Histogram(
                x=data[col],
                name=col,
                marker=dict(color=colors[idx % len(colors)]),
                opacity=0.7,
                nbinsx=30
            ))
        
        fig.update_layout(
            title=dict(text=title, font=dict(size=18, color='#1f2937')),
            xaxis_title='Values',
            yaxis_title='Frequency',
            barmode='overlay',
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            hovermode='x unified',
            font=dict(size=11)
        )
        
        return fig
    
    def _create_empty_chart(self, title: str) -> go.Figure:
        """Create an empty chart placeholder."""
        
        fig = go.Figure()
        fig.add_annotation(
            text="No data available for visualization",
            xref="paper", yref="paper",
            x=0.5, y=0.5, showarrow=False,
            font=dict(size=16, color='#999')
        )
        fig.update_layout(
            title=dict(text=title, font=dict(size=18, color='#1f2937')),
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            xaxis=dict(visible=False),
            yaxis=dict(visible=False)
        )
        
        return fig
    
    def create_before_after_comparison(
        self,
        data_before: pd.DataFrame,
        data_after: pd.DataFrame,
        columns: List[str],
        viz_type: str = 'bar'
    ) -> go.Figure:
        """
        Create side-by-side before/after comparison chart.
        """
        
        numeric_cols = [col for col in columns if col in data_before.select_dtypes(include=[np.number]).columns]
        
        if not numeric_cols:
            return self._create_empty_chart("Before/After Comparison")
        
        colors = self.COLORS_VIBRANT
        col = numeric_cols[0]
        
        # Calculate means for comparison
        before_mean = data_before[col].mean()
        after_mean = data_after[col].mean()
        
        fig = go.Figure()
        
        fig.add_trace(go.Bar(
            x=['Before', 'After'],
            y=[before_mean, after_mean],
            marker=dict(color=[colors[0], colors[1]]),
            text=[f'{before_mean:.2f}', f'{after_mean:.2f}'],
            textposition='auto',
            hovertemplate='<b>%{x}</b><br>Mean: %{y:.2f}<extra></extra>'
        ))
        
        fig.update_layout(
            title=dict(text=f"Before/After Comparison: {col}", font=dict(size=18)),
            yaxis_title='Mean Value',
            template=self.default_template,
            height=self.height,
            margin=self.margin,
            showlegend=False,
            font=dict(size=11)
        )
        
        return fig
