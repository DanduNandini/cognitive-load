# Cognitive Load Analysis Dashboard - Streamlit Setup Guide

## Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Run the Application
```bash
streamlit run app.py
```

### Step 3: Open in Browser
The app will automatically open at `http://localhost:8501`

---

## Complete Setup Instructions

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. **Clone or Download Project**
   ```bash
   cd your-project-directory
   ```

2. **Create Virtual Environment (Recommended)**
   ```bash
   python -m venv venv
   
   # On Windows:
   venv\Scripts\activate
   
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run Application**
   ```bash
   streamlit run app.py
   ```

5. **Access Dashboard**
   - Open browser to: `http://localhost:8501`
   - Dashboard loads automatically

---

## Project Structure

```
project/
├── app.py                          # Main Streamlit application
├── requirements.txt                # Python dependencies
├── modules/
│   ├── cognitive_calculator.py    # Cognitive load metric calculations
│   ├── visualizer.py              # Chart and visualization engine
│   ├── data_processor.py           # Data loading and preprocessing
│   └── report_generator.py         # PDF/text report generation
├── sample_data.csv                # Sample dataset for testing
└── STREAMLIT_SETUP.md            # This file
```

---

## Features Overview

### 📊 4 Main Tabs

1. **Learn Tab**
   - Educational content about cognitive load
   - Detailed metric explanations
   - Optimization strategies

2. **BEFORE Optimization Tab**
   - Current state analysis
   - Real-time visualizations
   - Problem area identification
   - Interactive charts (bar, line, pie, scatter, heatmap, histogram)

3. **AFTER Optimization Tab**
   - Projected improvements (35% optimization)
   - Simplified visualizations
   - Implementation roadmap
   - Expected impact metrics

4. **Comparison Tab**
   - Side-by-side metrics comparison
   - Improvement percentages
   - Business impact projection
   - ROI analysis

### 🧠 6 Cognitive Load Metrics

1. **Cognitive Load Score** (0-100)
   - Overall mental effort required
   - Low: 0-30, Medium: 31-60, High: 61-100

2. **Effort Score** (1-10)
   - Practical effort scale
   - Minimal: 1-3, Moderate: 4-7, Intense: 8-10

3. **Complexity Index** (0-100)
   - Data structure complexity
   - Based on columns, types, variance

4. **Processing Time** (ms/record)
   - Time to understand data
   - Lower is better

5. **Error Propensity** (%)
   - Likelihood of misinterpretation
   - 0-20%: Safe, 21-50%: Concerning, 51-100%: Critical

6. **Information Density**
   - Info units per visual element
   - Affects cognitive burden

### 📈 Visualization Types

- **Bar Chart**: Summary statistics (min/mean/max)
- **Line Chart**: Trend analysis over records
- **Pie Chart**: Distribution and proportions
- **Scatter Plot**: Relationship analysis
- **Heatmap**: Correlation and patterns
- **Histogram**: Distribution frequencies

### 🎨 Color Schemes

- **Vibrant Palette**: 8 distinct colors for easy differentiation
- **Optimized Palette**: Softer colors for reduced cognitive load
- Color-blind friendly (WCAG AA compliant)

---

## Usage Guide

### Uploading Data

1. Click **"Upload your dataset"** in the sidebar
2. Select CSV or Excel file
3. System automatically validates and loads data
4. Displays: rows, columns, preview

### Running Analysis

1. **Select Columns**: Choose numeric columns to analyze
2. **Choose Viz Type**: Select visualization type (bar, line, pie, etc.)
3. **Set Threshold**: Adjust cognitive load threshold (0-100)
4. **Click Analyze**: Button starts analysis

### Interpreting Results

**BEFORE Tab:**
- View current cognitive load metrics
- Identify problem areas (⚠️ warnings)
- See data in chosen visualization
- Understand complexity level

**AFTER Tab:**
- See optimized metrics (35% improvement)
- View implementation recommendations
- Understand expected improvements
- Get actionable steps

**Comparison Tab:**
- Compare metrics side-by-side
- View improvement percentages
- Understand business impact
- See ROI projections

---

## Sample Data

A sample dataset is included (`sample_data.csv`) with:
- 100 rows of realistic data
- 8 numeric columns:
  - Product_ID, Sales, Quantity, Revenue
  - Customer_Satisfaction, Response_Time_ms
  - Conversion_Rate, Error_Rate

**Quick Test:**
1. Run app: `streamlit run app.py`
2. Upload `sample_data.csv`
3. Select all columns
4. Choose "bar" visualization
5. Click "Analyze Data"
6. Explore all 4 tabs

---

## Troubleshooting

### Error: "ModuleNotFoundError"
```bash
# Reinstall dependencies
pip install -r requirements.txt --upgrade
```

### Port 8501 Already in Use
```bash
# Use different port
streamlit run app.py --server.port 8502
```

### Slow Performance
- Use smaller dataset (< 10,000 rows)
- Select fewer columns
- Reduce visualization complexity

### Data Not Displaying
- Ensure file is valid CSV/Excel
- Check for proper column headers
- Verify numeric columns are selected

---

## Configuration

### Adjust App Settings

Edit in `app.py`:
```python
# Change default visualization
st.session_state.viz_type = 'bar'

# Modify color palette
COLORS_VIBRANT = ['#3b82f6', '#ef4444', ...]

# Adjust chart height
self.height = 450

# Change optimization factor
optimization_factor = 0.35
```

### Streamlit Configuration

Create `.streamlit/config.toml`:
```toml
[theme]
primaryColor = "#3b82f6"
backgroundColor = "#ffffff"
secondaryBackgroundColor = "#f0f2f6"
textColor = "#262730"
font = "sans serif"

[server]
port = 8501
```

---

## Performance Tips

1. **Limit Dataset Size**: Keep under 10,000 rows for best performance
2. **Use Fewer Columns**: Select only necessary columns for analysis
3. **Cache Results**: App automatically caches calculations
4. **Filter Data**: Use sidebar filters for large datasets

---

## Security Notes

- Data is processed locally (not sent to servers)
- No persistent data storage
- Files stored only during session
- Session clears on app restart

---

## Dependencies Explained

- **streamlit**: Web framework
- **pandas**: Data manipulation
- **numpy**: Numerical computations
- **plotly**: Interactive charts
- **openpyxl**: Excel file support

---

## Common Use Cases

### 1. Analyze Dashboard Data
- Upload your dashboard data
- Check cognitive load metrics
- Get optimization recommendations

### 2. Compare Visualizations
- Upload same data
- Switch between chart types
- See which loads less cognitively

### 3. Validate UX Changes
- Test before/after redesign
- Measure cognitive load reduction
- Demonstrate ROI to stakeholders

### 4. Educational Purpose
- Learn about cognitive load
- Understand data visualization impact
- Apply science-based design principles

---

## Advanced Usage

### Custom Metrics

Edit `modules/cognitive_calculator.py`:
```python
def custom_metric(self, data):
    # Your custom calculation
    return result
```

### Custom Visualizations

Edit `modules/visualizer.py`:
```python
def _create_custom_chart(self, data, colors, title):
    # Your chart code
    return fig
```

### Integration with Other Tools

```python
# Export metrics for external use
metrics_json = json.dumps(metrics_before)

# Use in data pipeline
from modules.cognitive_calculator import CognitiveLoadCalculator
calculator = CognitiveLoadCalculator()
metrics = calculator.calculate_metrics(data)
```

---

## Support & Documentation

### Built-In Help
- Hover over metrics for explanations
- Click expanders for detailed info
- Use sidebar hints

### External Resources
- Streamlit Docs: https://docs.streamlit.io
- Cognitive Load Theory: https://en.wikipedia.org/wiki/Cognitive_load
- Data Visualization Best Practices

---

## Version Information

- **Version**: 1.0.0
- **Python**: 3.8+
- **Streamlit**: 1.28.1+
- **Last Updated**: 2024

---

## License

This project is open-source and free to use.

Enjoy your Cognitive Load Analysis Dashboard! 🧠📊
