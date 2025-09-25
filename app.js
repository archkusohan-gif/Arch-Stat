// Dashboard Application JavaScript

class GreenBuildingDashboard {
    constructor() {
        this.data = {
            kpis: {
                total_buildings: 6,
                total_energy_consumption_gwh: 864.78,
                avg_energy_intensity: 1.8424,
                total_carbon_emissions_tons: 345.91,
                total_energy_cost_k: 103.8,
                efficiency_improvement_percent: 8.5,
                renewable_energy_percent: 65.2,
                water_savings_percent: 23.4
            },
            buildings: [
                {"building_id": "B001", "name": "Green Office Tower", "type": "Office", "area_sqft": 125000, "floors": 30, "year_built": 2018, "certification": "LEED Platinum", "avg_energy_intensity": 1.5451, "total_energy_2024": 1692967.69, "total_carbon_2024": 677187.30, "total_cost_2024": 203156.15, "efficiency_rating": "A+"},
                {"building_id": "B002", "name": "Eco Residential Complex", "type": "Residential", "area_sqft": 200000, "floors": 15, "year_built": 2020, "certification": "BREEAM Outstanding", "avg_energy_intensity": 1.1862, "total_energy_2024": 2078603.08, "total_carbon_2024": 831441.09, "total_cost_2024": 249432.81, "efficiency_rating": "A+"},
                {"building_id": "B003", "name": "Sustainable Campus Center", "type": "Educational", "area_sqft": 85000, "floors": 5, "year_built": 2019, "certification": "LEED Gold", "avg_energy_intensity": 1.4505, "total_energy_2024": 1080747.48, "total_carbon_2024": 432299.01, "total_cost_2024": 129689.60, "efficiency_rating": "A"},
                {"building_id": "B004", "name": "Green Hospital Wing", "type": "Healthcare", "area_sqft": 150000, "floors": 8, "year_built": 2021, "certification": "LEED Silver", "avg_energy_intensity": 2.3074, "total_energy_2024": 3031277.50, "total_carbon_2024": 1212510.77, "total_cost_2024": 363753.14, "efficiency_rating": "A"},
                {"building_id": "B005", "name": "Smart Retail Plaza", "type": "Retail", "area_sqft": 75000, "floors": 3, "year_built": 2017, "certification": "ENERGY STAR", "avg_energy_intensity": 1.8475, "total_energy_2024": 1214542.66, "total_carbon_2024": 485817.00, "total_cost_2024": 145745.29, "efficiency_rating": "A"},
                {"building_id": "B006", "name": "Zero Energy Lab", "type": "Laboratory", "area_sqft": 60000, "floors": 4, "year_built": 2022, "certification": "Living Building Challenge", "avg_energy_intensity": 4.1842, "total_energy_2024": 2198654.42, "total_carbon_2024": 879461.86, "total_cost_2024": 263838.63, "efficiency_rating": "A+"}
            ],
            monthly_trends: [
                {"month": "2024-01", "total_energy": 850.2, "avg_intensity": 1.76},
                {"month": "2024-02", "total_energy": 780.5, "avg_intensity": 1.68},
                {"month": "2024-03", "total_energy": 720.8, "avg_intensity": 1.55},
                {"month": "2024-04", "total_energy": 680.3, "avg_intensity": 1.48},
                {"month": "2024-05", "total_energy": 640.7, "avg_intensity": 1.42},
                {"month": "2024-06", "total_energy": 620.1, "avg_intensity": 1.38},
                {"month": "2024-07", "total_energy": 710.9, "avg_intensity": 1.52},
                {"month": "2024-08", "total_energy": 750.4, "avg_intensity": 1.58},
                {"month": "2024-09", "total_energy": 690.2, "avg_intensity": 1.46},
                {"month": "2024-10", "total_energy": 740.6, "avg_intensity": 1.54},
                {"month": "2024-11", "total_energy": 800.3, "avg_intensity": 1.67},
                {"month": "2024-12", "total_energy": 864.8, "avg_intensity": 1.84}
            ],
            insights: [
                "Laboratory buildings show 2.7x higher energy intensity compared to residential buildings",
                "LEED Platinum and BREEAM Outstanding buildings achieve 15% better efficiency than average",
                "Optimal building size for energy efficiency ranges from 85,000 to 150,000 sq ft",
                "Newer buildings (2020-2022) demonstrate 12% improvement in energy performance",
                "Peak energy consumption occurs during winter months (Dec-Feb) with 25% increase"
            ]
        };
        
        this.charts = {};
        this.currentSort = { column: null, direction: 'asc' };
        this.filteredBuildings = [...this.data.buildings];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCurrentTime();
        this.displayInsights();
        this.renderBuildingsTable();
        
        // Initialize charts after a brief delay to ensure DOM is ready
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
        
        // Update time every minute
        setInterval(() => this.updateCurrentTime(), 60000);
    }

    setupEventListeners() {
        // Navigation tabs
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const section = e.target.dataset.section;
                this.showSection(section);
            });
        });

        // Table sorting
        document.querySelectorAll('.buildings-table th[data-sort]').forEach(header => {
            header.addEventListener('click', (e) => {
                const column = e.target.dataset.sort;
                this.sortTable(column);
            });
        });

        // Search and filters
        document.getElementById('buildingSearch').addEventListener('input', (e) => {
            this.filterBuildings();
        });

        document.getElementById('efficiencyFilter').addEventListener('change', (e) => {
            this.filterBuildings();
        });

        document.getElementById('chartFilter').addEventListener('change', (e) => {
            this.updateCharts(e.target.value);
        });

        // Collaboration features
        document.getElementById('saveNotesBtn').addEventListener('click', () => {
            this.saveNotes();
        });

        document.getElementById('addCommentBtn').addEventListener('click', () => {
            this.addComment();
        });

        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportReport();
        });

        document.getElementById('shareBtn').addEventListener('click', () => {
            this.shareDashboard();
        });
    }

    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            timeZone: 'Asia/Dhaka',
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        document.getElementById('currentTime').textContent = timeString;
    }

    showSection(sectionName) {
        // Update tab states
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update section visibility
        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        // Refresh charts if analytics section is shown
        if (sectionName === 'analytics') {
            setTimeout(() => this.refreshCharts(), 100);
        }
    }

    initializeCharts() {
        this.createEnergyByTypeChart();
        this.createMonthlyTrendsChart();
        this.createAreaIntensityChart();
        this.createCertificationChart();
    }

    createEnergyByTypeChart() {
        const ctx = document.getElementById('energyByTypeChart').getContext('2d');
        
        // Aggregate energy by building type
        const typeData = {};
        this.data.buildings.forEach(building => {
            if (!typeData[building.type]) {
                typeData[building.type] = 0;
            }
            typeData[building.type] += building.total_energy_2024 / 1000000; // Convert to GWh
        });

        this.charts.energyByType = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(typeData),
                datasets: [{
                    label: 'Energy Consumption (GWh)',
                    data: Object.values(typeData),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
                    borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Energy Consumption (GWh)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Building Type'
                        }
                    }
                }
            }
        });
    }

    createMonthlyTrendsChart() {
        const ctx = document.getElementById('monthlyTrendsChart').getContext('2d');
        
        const months = this.data.monthly_trends.map(item => {
            const date = new Date(item.month + '-01');
            return date.toLocaleDateString('en-US', { month: 'short' });
        });

        this.charts.monthlyTrends = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Total Energy (GWh)',
                    data: this.data.monthly_trends.map(item => item.total_energy),
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Avg Intensity (kWh/sqft)',
                    data: this.data.monthly_trends.map(item => item.avg_intensity),
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Energy (GWh)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Intensity (kWh/sqft)'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                }
            }
        });
    }

    createAreaIntensityChart() {
        const ctx = document.getElementById('areaIntensityChart').getContext('2d');

        this.charts.areaIntensity = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Buildings',
                    data: this.data.buildings.map(building => ({
                        x: building.area_sqft / 1000, // Convert to thousands
                        y: building.avg_energy_intensity
                    })),
                    backgroundColor: '#1FB8CD',
                    borderColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Building Area (thousands sq ft)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Energy Intensity (kWh/sqft)'
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const building = dashboard.data.buildings[context.dataIndex];
                                return `${building.name}: ${context.parsed.y.toFixed(2)} kWh/sqft`;
                            }
                        }
                    }
                }
            }
        });
    }

    createCertificationChart() {
        const ctx = document.getElementById('certificationChart').getContext('2d');
        
        // Count buildings by certification
        const certData = {};
        this.data.buildings.forEach(building => {
            if (!certData[building.certification]) {
                certData[building.certification] = 0;
            }
            certData[building.certification]++;
        });

        this.charts.certification = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(certData),
                datasets: [{
                    data: Object.values(certData),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    refreshCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart && chart.resize) {
                chart.resize();
            }
        });
    }

    updateCharts(filterType) {
        let filteredData = this.data.buildings;
        
        if (filterType !== 'all') {
            filteredData = this.data.buildings.filter(building => 
                building.type.toLowerCase() === filterType.toLowerCase()
            );
        }

        // Update energy by type chart
        if (this.charts.energyByType) {
            const typeData = {};
            filteredData.forEach(building => {
                if (!typeData[building.type]) {
                    typeData[building.type] = 0;
                }
                typeData[building.type] += building.total_energy_2024 / 1000000;
            });

            this.charts.energyByType.data.labels = Object.keys(typeData);
            this.charts.energyByType.data.datasets[0].data = Object.values(typeData);
            this.charts.energyByType.update();
        }
    }

    renderBuildingsTable() {
        const tbody = document.getElementById('buildingsTableBody');
        tbody.innerHTML = '';

        this.filteredBuildings.forEach(building => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${building.name}</td>
                <td>${building.type}</td>
                <td>${building.area_sqft.toLocaleString()}</td>
                <td><span class="certification-badge">${building.certification}</span></td>
                <td>${building.avg_energy_intensity.toFixed(2)} kWh/sqft</td>
                <td><span class="efficiency-badge ${building.efficiency_rating.toLowerCase().replace('+', '-plus')}">${building.efficiency_rating}</span></td>
                <td>
                    <div class="building-actions">
                        <button class="btn-icon" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-icon" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    sortTable(column) {
        const direction = this.currentSort.column === column && this.currentSort.direction === 'asc' ? 'desc' : 'asc';
        this.currentSort = { column, direction };

        this.filteredBuildings.sort((a, b) => {
            let aVal = a[column];
            let bVal = b[column];

            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }

            if (direction === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        this.renderBuildingsTable();
        this.updateSortIndicators(column, direction);
    }

    updateSortIndicators(column, direction) {
        document.querySelectorAll('.buildings-table th i').forEach(icon => {
            icon.className = 'fas fa-sort';
        });

        const activeHeader = document.querySelector(`[data-sort="${column}"] i`);
        if (activeHeader) {
            activeHeader.className = direction === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
        }
    }

    filterBuildings() {
        const searchTerm = document.getElementById('buildingSearch').value.toLowerCase();
        const efficiencyFilter = document.getElementById('efficiencyFilter').value;

        this.filteredBuildings = this.data.buildings.filter(building => {
            const matchesSearch = building.name.toLowerCase().includes(searchTerm) ||
                                building.type.toLowerCase().includes(searchTerm) ||
                                building.certification.toLowerCase().includes(searchTerm);
            
            const matchesEfficiency = efficiencyFilter === 'all' || building.efficiency_rating === efficiencyFilter;

            return matchesSearch && matchesEfficiency;
        });

        this.renderBuildingsTable();
    }

    displayInsights() {
        const insightsContainer = document.getElementById('keyInsights');
        insightsContainer.innerHTML = '';

        this.data.insights.forEach(insight => {
            const insightElement = document.createElement('div');
            insightElement.className = 'insight-item';
            insightElement.textContent = insight;
            insightsContainer.appendChild(insightElement);
        });
    }

    saveNotes() {
        const notes = document.getElementById('projectNotes').value;
        if (notes.trim()) {
            // In a real application, this would save to a backend
            alert('Notes saved successfully!');
        }
    }

    addComment() {
        const commentText = document.getElementById('newComment').value.trim();
        if (commentText) {
            const commentsSection = document.getElementById('commentsSection');
            const newComment = document.createElement('div');
            newComment.className = 'comment';
            newComment.innerHTML = `
                <div class="comment-header">
                    <strong>Current User</strong>
                    <span class="comment-time">Just now</span>
                </div>
                <p>${commentText}</p>
            `;
            commentsSection.insertBefore(newComment, commentsSection.firstChild);
            document.getElementById('newComment').value = '';
        }
    }

    exportReport() {
        // Create a simple CSV export of building data
        const headers = ['Building Name', 'Type', 'Area (sq ft)', 'Certification', 'Energy Intensity', 'Efficiency Rating'];
        const csvContent = [
            headers.join(','),
            ...this.data.buildings.map(building => [
                `"${building.name}"`,
                building.type,
                building.area_sqft,
                `"${building.certification}"`,
                building.avg_energy_intensity,
                building.efficiency_rating
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'green_buildings_report.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    }

    shareDashboard() {
        if (navigator.share) {
            navigator.share({
                title: 'Green Building Analytics Dashboard',
                text: 'Check out this comprehensive building performance analysis',
                url: window.location.href
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert('Dashboard URL copied to clipboard!');
            });
        }
    }
}

// Initialize the dashboard when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new GreenBuildingDashboard();
});