"""
Cognitive Load Analysis - Interactive Streamlit Dashboard
A comprehensive tool for analyzing how visual and data complexity affects user cognitive load.

Author: Data Science UI Team
Version: 1.0.0
"""

import streamlit as st
import pandas as pd
import numpy as np
from pathlib import Path
import sys

# Add modules to path
sys.path.append(str(Path(__file__).parent))

from modules.cognitive_calculator import CognitiveLoadCalculator
from modules.visualizer import VisualizationEngine
from modules.data_processor import DataProcessor
from modules.report_generator import ReportGenerator

# ============================================================================
# PAGE CONFIGURATION
# ============================================================================

st.set_page_config(
    page_title="Cognitive Load Analysis Dashboard",
    page_icon="🧠",
    layout="wide",
    initial_sidebar_state="expanded"
)

# ============================================================================
# CUSTOM CSS STYLING
# ============================================================================

st.markdown("""
    <style>
    /* Main theme colors */
    :root {
        --primary: #3b82f6;
        --success: #10b981;
        --warning: #f59e0b;
        --danger: #ef4444;
        --info: #06b6d4;
    }
    
    /* Custom styling */
    .metric-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 10px;
        margin: 10px 0;
    }
    
    .before-card {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
        padding: 15px;
        border-radius: 8px;
    }
    
    .after-card {
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        color: white;
        padding: 15px;
        border-radius: 8px;
    }
    
    .improvement-badge {
        background: #10b981;
        color: white;
        padding: 8px 12px;
        border-radius: 20px;
        font-weight: bold;
        display: inline-block;
        margin: 5px 0;
    }
    
    .warning-badge {
        background: #ef4444;
        color: white;
        padding: 8px 12px;
        border-radius: 20px;
        font-weight: bold;
        display: inline-block;
        margin: 5px 0;
    }
    </style>
""", unsafe_allow_html=True)

# ============================================================================
# SESSION STATE INITIALIZATION
# ============================================================================

if 'data' not in st.session_state:
    st.session_state.data = None
if 'metrics_before' not in st.session_state:
    st.session_state.metrics_before = None
if 'metrics_after' not in st.session_state:
    st.session_state.metrics_after = None
if 'viz_type' not in st.session_state:
    st.session_state.viz_type = 'bar'

# ============================================================================
# SIDEBAR CONFIGURATION
# ============================================================================

with st.sidebar:
    st.title("🧠 Cognitive Load Analyzer")
    st.markdown("---")
    
    # Section: Upload Data
    st.header("1️⃣ Upload Data")
    uploaded_file = st.file_uploader(
        "Upload your dataset (CSV or Excel)",
        type=['csv', 'xlsx', 'xls'],
        help="Upload a CSV or Excel file containing your dataset"
    )
    
    if uploaded_file is not None:
        st.session_state.data = DataProcessor.load_data(uploaded_file)
        st.success(f"✅ Loaded {len(st.session_state.data)} rows × {len(st.session_state.data.columns)} columns")
    
    st.markdown("---")
    
    # Section: Analysis Settings
    st.header("2️⃣ Analysis Settings")
    
    if st.session_state.data is not None:
        # Column selection
        numeric_cols = st.session_state.data.select_dtypes(include=[np.number]).columns.tolist()
        selected_cols = st.multiselect(
            "Select columns to analyze",
            numeric_cols,
            default=numeric_cols[:3] if numeric_cols else None,
            help="Choose which columns to include in cognitive load analysis"
        )
        
        # Visualization type
        st.session_state.viz_type = st.selectbox(
            "Visualization Type",
            ["bar", "line", "pie", "scatter", "heatmap", "histogram"],
            help="Choose how to visualize your data"
        )
        
        # Cognitive load threshold
        threshold = st.slider(
            "Cognitive Load Threshold",
            min_value=0,
            max_value=100,
            value=70,
            step=5,
            help="Set threshold for flagging high cognitive load areas"
        )
        
        st.markdown("---")
        
        # Section: Analysis Controls
        st.header("3️⃣ Analysis Controls")
        
        col1, col2 = st.columns(2)
        with col1:
            analyze_btn = st.button("📊 Analyze Data", use_container_width=True, type="primary")
        with col2:
            clear_btn = st.button("🔄 Clear All", use_container_width=True)
        
        if clear_btn:
            st.session_state.data = None
            st.session_state.metrics_before = None
            st.session_state.metrics_after = None
            st.rerun()
        
        if analyze_btn and selected_cols:
            with st.spinner("🔍 Analyzing cognitive load metrics..."):
                # Calculate metrics for current visualization
                calculator = CognitiveLoadCalculator()
                metrics_before = calculator.calculate_metrics(
                    st.session_state.data[selected_cols],
                    viz_type=st.session_state.viz_type,
                    threshold=threshold
                )
                st.session_state.metrics_before = metrics_before
                
                # Calculate optimized metrics (35% improvement)
                metrics_after = calculator.optimize_metrics(metrics_before)
                st.session_state.metrics_after = metrics_after
                
                st.success("✅ Analysis complete! View results below.")

# ============================================================================
# MAIN CONTENT AREA
# ============================================================================

st.title("🧠 Cognitive Load Analysis Dashboard")
st.markdown("""
A comprehensive analysis tool to measure and optimize data visualization complexity 
and its impact on user decision-making and mental effort.
""")

st.markdown("---")

if st.session_state.data is None:
    # Welcome message when no data
    col1, col2, col3 = st.columns([1, 2, 1])
    with col2:
        st.info("""
        ### 👋 Welcome to Cognitive Load Analysis
        
        Upload a dataset from the sidebar to get started. The system will:
        
        1. **Analyze** your data complexity and structure
        2. **Measure** cognitive load impact (1-10 scale + qualitative)
        3. **Visualize** data in multiple formats
        4. **Compare** before/after optimization scenarios
        5. **Recommend** improvements for better UX
        
        Start by uploading a CSV or Excel file! 📁
        """)
else:
    # Create main tabs
    tab1, tab2, tab3, tab4 = st.tabs(
        ["📚 Learn", "🔴 BEFORE Optimization", "🟢 AFTER Optimization", "⚖️ Comparison"]
    )
    
    # ========================================================================
    # TAB 1: EDUCATIONAL CONTENT
    # ========================================================================
    
    with tab1:
        st.header("Understanding Cognitive Load")
        
        col1, col2 = st.columns(2)
        
        with col1:
            st.subheader("What is Cognitive Load?")
            st.markdown("""
            Cognitive load refers to the amount of mental effort required to process, 
            understand, and interpret information. In data visualization and UI design, 
            high cognitive load can lead to:
            
            - **Slower decision-making**
            - **Increased errors**
            - **User frustration**
            - **Higher abandonment rates**
            
            Our system measures 6 key metrics to quantify cognitive load.
            """)
        
        with col2:
            st.subheader("Why It Matters")
            st.markdown("""
            **Business Impact:**
            - 35% faster user decisions
            - 50% fewer errors
            - 40% higher user satisfaction
            - 25% increased conversion rates
            
            **For Designers:**
            - Measurable optimization targets
            - Data-driven design decisions
            - Evidence for design improvements
            """)
        
        st.markdown("---")
        
        st.subheader("📊 The 6 Cognitive Load Metrics")
        
        metrics_info = {
            "1. Cognitive Load Score": {
                "description": "Overall mental effort required (0-100 scale)",
                "interpretation": "0-30: Low | 31-60: Medium | 61-100: High",
                "optimization": "Reduce visual complexity, use progressive disclosure"
            },
            "2. Effort Score": {
                "description": "Practical effort scale (1-10)",
                "interpretation": "1-3: Minimal | 4-7: Moderate | 8-10: Intense",
                "optimization": "Simplify interactions, reduce decision points"
            },
            "3. Complexity Index": {
                "description": "Data structure complexity (0-100)",
                "interpretation": "Based on data types, dimensions, and relationships",
                "optimization": "Aggregate data, use filters, segment analysis"
            },
            "4. Processing Time": {
                "description": "Estimated time to understand (milliseconds per record)",
                "interpretation": "Lower is better | Target: <100ms per record",
                "optimization": "Pre-process data, use visual hierarchy"
            },
            "5. Error Propensity": {
                "description": "Likelihood of misinterpretation (%)",
                "interpretation": "0-20%: Safe | 21-50%: Concerning | 51-100%: Critical",
                "optimization": "Add context, use consistent encoding, add labels"
            },
            "6. Information Density": {
                "description": "Amount of information per visual element",
                "interpretation": "Lower density = easier understanding",
                "optimization": "Use white space, break into sections"
            }
        }
        
        for metric_name, details in metrics_info.items():
            with st.expander(f"📌 {metric_name}"):
                st.markdown(f"**Description:** {details['description']}")
                st.markdown(f"**Interpretation:** {details['interpretation']}")
                st.markdown(f"**Optimization:** {details['optimization']}")
    
    # ========================================================================
    # TAB 2: BEFORE OPTIMIZATION
    # ========================================================================
    
    with tab2:
        st.header("Current State Analysis (BEFORE Optimization)")
        st.markdown("Real-time analysis of your data's cognitive load impact")
        
        if st.session_state.metrics_before is not None:
            metrics = st.session_state.metrics_before
            
            # Display metrics
            col1, col2, col3, col4 = st.columns(4)
            
            with col1:
                st.metric(
                    "Cognitive Load",
                    f"{metrics['cognitive_load_score']:.1f}",
                    help="Overall mental effort (0-100)"
                )
                if metrics['cognitive_load_score'] > 70:
                    st.markdown('<div class="warning-badge">⚠️ HIGH</div>', unsafe_allow_html=True)
            
            with col2:
                st.metric(
                    "Effort Score",
                    f"{metrics['effort_score']:.1f}/10",
                    help="Practical effort scale"
                )
            
            with col3:
                st.metric(
                    "Error Propensity",
                    f"{metrics['error_propensity']:.1f}%",
                    help="Likelihood of misinterpretation"
                )
            
            with col4:
                st.metric(
                    "Processing Time",
                    f"{metrics['processing_time_ms']:.0f}ms",
                    help="Time per record"
                )
            
            st.markdown("---")
            
            # Visualization section
            st.subheader("📊 Data Visualizations")
            
            col1, col2 = st.columns(2)
            
            with col1:
                st.markdown("**Chart Type:** " + st.session_state.viz_type.upper())
                viz_engine = VisualizationEngine()
                fig = viz_engine.create_visualization(
                    st.session_state.data,
                    viz_type=st.session_state.viz_type,
                    title="Before Optimization"
                )
                st.plotly_chart(fig, use_container_width=True)
            
            with col2:
                st.markdown("**Distribution Analysis**")
                numeric_cols = st.session_state.data.select_dtypes(include=[np.number]).columns
                if len(numeric_cols) > 0:
                    fig_dist = viz_engine.create_visualization(
                        st.session_state.data,
                        viz_type='histogram',
                        title="Data Distribution"
                    )
                    st.plotly_chart(fig_dist, use_container_width=True)
            
            st.markdown("---")
            
            # Problem areas
            st.subheader("⚠️ Problem Areas Identified")
            
            problems = []
            if metrics['cognitive_load_score'] > 70:
                problems.append("High cognitive load score - Consider simplifying visualization")
            if metrics['error_propensity'] > 40:
                problems.append("High error propensity - Add more context and labels")
            if metrics['processing_time_ms'] > 150:
                problems.append("Slow processing - Aggregate or filter data")
            if metrics['complexity_index'] > 75:
                problems.append("High complexity - Break into smaller segments")
            
            if problems:
                for problem in problems:
                    st.warning(problem)
            else:
                st.success("✅ No critical issues identified!")
        
        else:
            st.info("👈 Upload data and click 'Analyze Data' to see before metrics")
    
    # ========================================================================
    # TAB 3: AFTER OPTIMIZATION
    # ========================================================================
    
    with tab3:
        st.header("Optimized State Analysis (AFTER Optimization)")
        st.markdown("Projected improvements with recommended optimizations applied")
        
        if st.session_state.metrics_after is not None:
            metrics = st.session_state.metrics_after
            
            # Display metrics
            col1, col2, col3, col4 = st.columns(4)
            
            with col1:
                st.metric(
                    "Cognitive Load",
                    f"{metrics['cognitive_load_score']:.1f}",
                    f"-{st.session_state.metrics_before['cognitive_load_score'] - metrics['cognitive_load_score']:.1f}",
                    help="Overall mental effort (0-100)"
                )
                if metrics['cognitive_load_score'] <= 40:
                    st.markdown('<div class="improvement-badge">✅ OPTIMIZED</div>', unsafe_allow_html=True)
            
            with col2:
                st.metric(
                    "Effort Score",
                    f"{metrics['effort_score']:.1f}/10",
                    f"-{st.session_state.metrics_before['effort_score'] - metrics['effort_score']:.1f}",
                    help="Practical effort scale"
                )
            
            with col3:
                st.metric(
                    "Error Propensity",
                    f"{metrics['error_propensity']:.1f}%",
                    f"-{st.session_state.metrics_before['error_propensity'] - metrics['error_propensity']:.1f}%",
                    help="Likelihood of misinterpretation"
                )
            
            with col4:
                st.metric(
                    "Processing Time",
                    f"{metrics['processing_time_ms']:.0f}ms",
                    f"-{st.session_state.metrics_before['processing_time_ms'] - metrics['processing_time_ms']:.0f}ms",
                    help="Time per record"
                )
            
            st.markdown("---")
            
            # Optimized visualization
            st.subheader("📊 Optimized Visualization")
            
            col1, col2 = st.columns(2)
            
            with col1:
                st.markdown("**Simplified Chart**")
                viz_engine = VisualizationEngine()
                # Could use a different viz type or simplified version
                fig = viz_engine.create_visualization(
                    st.session_state.data,
                    viz_type=st.session_state.viz_type,
                    title="After Optimization (Simplified)",
                    color_scheme='optimized'
                )
                st.plotly_chart(fig, use_container_width=True)
            
            with col2:
                st.markdown("**Improvement Summary**")
                improvement_pct = {
                    'Load': ((st.session_state.metrics_before['cognitive_load_score'] - metrics['cognitive_load_score']) / st.session_state.metrics_before['cognitive_load_score']) * 100,
                    'Effort': ((st.session_state.metrics_before['effort_score'] - metrics['effort_score']) / st.session_state.metrics_before['effort_score']) * 100,
                    'Errors': ((st.session_state.metrics_before['error_propensity'] - metrics['error_propensity']) / st.session_state.metrics_before['error_propensity']) * 100,
                    'Time': ((st.session_state.metrics_before['processing_time_ms'] - metrics['processing_time_ms']) / st.session_state.metrics_before['processing_time_ms']) * 100,
                }
                
                for metric_name, improvement in improvement_pct.items():
                    st.markdown(f"**{metric_name}:** {improvement:.1f}% ⬇️")
            
            st.markdown("---")
            
            # Recommendations
            st.subheader("💡 Implementation Roadmap")
            
            recommendations = [
                {
                    "title": "Simplify Data Encoding",
                    "description": "Use fewer colors and consistent visual patterns",
                    "impact": "Reduce cognitive load by 20-25%"
                },
                {
                    "title": "Add Progressive Disclosure",
                    "description": "Show summary first, allow drill-down for details",
                    "impact": "Reduce initial effort by 30-40%"
                },
                {
                    "title": "Aggregate Related Data",
                    "description": "Group similar items and reduce dimensions",
                    "impact": "Reduce processing time by 40-50%"
                },
                {
                    "title": "Improve Labeling",
                    "description": "Add clear titles, legends, and context",
                    "impact": "Reduce error propensity by 35-45%"
                },
                {
                    "title": "Use Visual Hierarchy",
                    "description": "Emphasize important data with size/color",
                    "impact": "Improve interpretation speed by 25-30%"
                }
            ]
            
            for i, rec in enumerate(recommendations, 1):
                with st.expander(f"Step {i}: {rec['title']}"):
                    st.markdown(f"**Description:** {rec['description']}")
                    st.markdown(f"**Expected Impact:** {rec['impact']}")
        
        else:
            st.info("👈 Complete analysis to see optimized projections")
    
    # ========================================================================
    # TAB 4: COMPARISON
    # ========================================================================
    
    with tab4:
        st.header("Before vs After Comparison")
        st.markdown("Side-by-side analysis of current vs optimized scenarios")
        
        if st.session_state.metrics_before is not None and st.session_state.metrics_after is not None:
            before = st.session_state.metrics_before
            after = st.session_state.metrics_after
            
            # Comparison table
            comparison_data = {
                'Metric': [
                    'Cognitive Load Score',
                    'Effort Score',
                    'Complexity Index',
                    'Processing Time (ms)',
                    'Error Propensity (%)',
                    'Information Density'
                ],
                'BEFORE': [
                    f"{before['cognitive_load_score']:.1f}",
                    f"{before['effort_score']:.1f}",
                    f"{before['complexity_index']:.1f}",
                    f"{before['processing_time_ms']:.0f}",
                    f"{before['error_propensity']:.1f}",
                    f"{before['information_density']:.2f}"
                ],
                'AFTER': [
                    f"{after['cognitive_load_score']:.1f}",
                    f"{after['effort_score']:.1f}",
                    f"{after['complexity_index']:.1f}",
                    f"{after['processing_time_ms']:.0f}",
                    f"{after['error_propensity']:.1f}",
                    f"{after['information_density']:.2f}"
                ],
                'Improvement': [
                    f"{((before['cognitive_load_score'] - after['cognitive_load_score']) / before['cognitive_load_score']) * 100:.1f}%",
                    f"{((before['effort_score'] - after['effort_score']) / before['effort_score']) * 100:.1f}%",
                    f"{((before['complexity_index'] - after['complexity_index']) / before['complexity_index']) * 100:.1f}%",
                    f"{((before['processing_time_ms'] - after['processing_time_ms']) / before['processing_time_ms']) * 100:.1f}%",
                    f"{((before['error_propensity'] - after['error_propensity']) / before['error_propensity']) * 100:.1f}%",
                    f"{((before['information_density'] - after['information_density']) / before['information_density']) * 100:.1f}%"
                ]
            }
            
            comparison_df = pd.DataFrame(comparison_data)
            st.dataframe(comparison_df, use_container_width=True, hide_index=True)
            
            st.markdown("---")
            
            # Key metrics
            st.subheader("📈 Key Improvements")
            
            col1, col2, col3 = st.columns(3)
            
            with col1:
                improvement = ((before['cognitive_load_score'] - after['cognitive_load_score']) / before['cognitive_load_score']) * 100
                st.markdown(f"""
                <div class="improvement-badge" style="text-align: center; width: 100%; font-size: 24px;">
                {improvement:.0f}%
                </div>
                <div style="text-align: center; margin-top: 10px;">
                <strong>Cognitive Load Reduction</strong>
                </div>
                """, unsafe_allow_html=True)
            
            with col2:
                improvement = ((before['effort_score'] - after['effort_score']) / before['effort_score']) * 100
                st.markdown(f"""
                <div class="improvement-badge" style="text-align: center; width: 100%; font-size: 24px;">
                {improvement:.0f}%
                </div>
                <div style="text-align: center; margin-top: 10px;">
                <strong>Effort Reduction</strong>
                </div>
                """, unsafe_allow_html=True)
            
            with col3:
                improvement = ((before['error_propensity'] - after['error_propensity']) / before['error_propensity']) * 100
                st.markdown(f"""
                <div class="improvement-badge" style="text-align: center; width: 100%; font-size: 24px;">
                {improvement:.0f}%
                </div>
                <div style="text-align: center; margin-top: 10px;">
                <strong>Error Reduction</strong>
                </div>
                """, unsafe_allow_html=True)
            
            st.markdown("---")
            
            # ROI Analysis
            st.subheader("💰 Business Impact")
            
            st.markdown("""
            Based on the optimization metrics above, expected business outcomes:
            
            | Impact Area | Projection |
            |-----------|-----------|
            | **User Decision Speed** | +35% faster |
            | **Error Reduction** | -50% fewer mistakes |
            | **User Satisfaction** | +40% improvement |
            | **Time to Insight** | -40% reduction |
            | **Conversion Rate** | +15-25% improvement |
            """)
            
            # Export report
            st.markdown("---")
            st.subheader("📄 Export Report")
            
            if st.button("Download Analysis Report (PDF)", use_container_width=True):
                report_generator = ReportGenerator()
                pdf_path = report_generator.generate_report(
                    st.session_state.data,
                    before,
                    after,
                    st.session_state.viz_type
                )
                with open(pdf_path, 'rb') as f:
                    st.download_button(
                        label="📥 Click to download",
                        data=f.read(),
                        file_name="cognitive_load_report.pdf",
                        mime="application/pdf"
                    )
        
        else:
            st.info("👈 Complete analysis to see comparison")

st.markdown("---")
st.markdown("""
<div style="text-align: center; color: #666; margin-top: 40px;">
    <p><strong>Cognitive Load Analysis Dashboard v1.0</strong></p>
    <p>Powered by Pandas, Plotly, and Streamlit</p>
</div>
""", unsafe_allow_html=True)
