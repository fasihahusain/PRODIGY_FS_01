import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../model/employee';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-form.html'
})
export class EmployeeFormComponent implements OnInit {
  employeeObject: Employee = new Employee();
  
  private empService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  departmentList: any[] = [];
  designationList: any[] = [];
  isEditMode: boolean = false;

  ngOnInit(): void {
    this.loadDepartments();
    
    // URL parameter se checking ki id pass hui h ya nahi
    this.route.params.subscribe((params) => {
      const empId = Number(params['id']);
      if (empId) {
        this.isEditMode = true;
        this.loadEmployeeDetails(empId);
      }
    });
  }

  loadDepartments() {
    this.empService.getDepartments().subscribe((res: any) => {
      this.departmentList = res.data;
    });
  }

  onDepartmentChange(isInitialLoad: boolean = false) {
    const deptId = Number(this.employeeObject.departmentId);
    if (deptId) {
      this.empService.getDesignationsByDeptId(deptId).subscribe((res: any) => {
        this.designationList = res.data;
        // Agar edit mode khula hai toh initially placeholder ko replace karein
        if (!isInitialLoad) {
          this.employeeObject.designationId = '';
        }
      });
    } else {
      this.designationList = [];
    }
  }

  loadEmployeeDetails(id: number) {
    this.empService.getEmployeeById(id).subscribe((res: any) => {
      if (res.data) {
        this.employeeObject = res.data;
        // Edit mode me designation dependency trigger karne ke liye true pass kiya
        this.onDepartmentChange(true);
      }
    });
  }

  onSaveEmployee() {
    this.empService.createEmployee(this.employeeObject).subscribe((res: any) => {
      if(res.result) {
        alert(this.isEditMode ? "Employee Updated Successfully!" : "Employee Created Successfully!");
        this.router.navigate(['/list']); // Back to table list
      }
    });
  }
}