import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; // 1. Forms binding imports must be here
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // 2. Modulating arrays properly
  templateUrl: './employee-list.html'
})
export class EmployeeListComponent implements OnInit {
  private empService = inject(EmployeeService);
  private router = inject(Router);

  employeeList: any[] = [];
  filteredEmployeeList: any[] = [];
  searchQuery: string = '';

  ngOnInit(): void {
    this.loadAllEmployees();
  }

  loadAllEmployees() {
    this.empService.getAllEmployees().subscribe((res: any) => {
      this.employeeList = res.data;
      this.filteredEmployeeList = res.data; // Initial list assignment
    });
  }

  // 3. Dynamic Filtering Feature logic from video end part
  onSearch() {
    if (this.searchQuery.trim() !== '') {
      this.filteredEmployeeList = this.employeeList.filter(emp => 
        emp.fullName.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    } else {
      this.filteredEmployeeList = this.employeeList;
    }
  }

  onEdit(id: number) {
    this.router.navigate(['/edit-employee', id]);
  }

  onDelete(id: number) {
    const isConfirm = confirm("Are you sure you want to delete this employee record?");
    if (isConfirm) {
      this.empService.deleteEmployeeById(id).subscribe((res: any) => {
        if(res.result) {
          alert("Employee Deleted Successfully!");
          this.loadAllEmployees();
        }
      });
    }
  }
}