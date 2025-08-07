import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {


  showNotifications = false;
  notifications = [
    'New user registered',
    'Server backup completed',
    'Monthly report is ready'
  ];

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

  pieData = [
    { label: 'Product A', value: 30, color: '#AEC6CF' },
    { label: 'Product B', value: 50, color: '#FFB347' },
    { label: 'Product C', value: 20, color: '#77DD77' }
  ];

  lineData = [
    { label: 'Sales', values: [65, 59, 80, 81, 56, 55], color: '#AEC6CF' },
    { label: 'Visitors', values: [28, 48, 40, 19, 86, 27], color: '#FFB347' }
  ];

  months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  recentActivities = [
    { text: 'User John added a new product', time: '2 hrs ago' },
    { text: 'Sales increased by 15% in March', time: '1 day ago' },
    { text: 'New user registered: Anna', time: '2 days ago' },
    { text: 'Product B stock running low', time: '3 days ago' }
  ];

  topProducts = [
    { name: 'Product A', sales: 150 },
    { name: 'Product B', sales: 120 },
    { name: 'Product C', sales: 90 }
  ];

  get totalPieValue() {
    return this.pieData.reduce((sum, item) => sum + item.value, 0);
  }
}
