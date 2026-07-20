import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../model/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private STORAGE_KEY = 'local_employees';

  private departments = [
    { departmentId: 1, departmentName: 'Sales & Business' },
    { departmentId: 2, departmentName: 'Marketing & Media' },
    { departmentId: 3, departmentName: 'Development' }
  ];

  private designations = [
    { designationId: 101, departmentId: 1, designationName: 'Sales Lead' },
    { designationId: 102, departmentId: 1, designationName: 'Sales Manager' },
    { designationId: 201, departmentId: 2, designationName: 'Social Media Expert' },
    { designationId: 202, departmentId: 2, designationName: 'SEO Analyst' },
    { designationId: 301, departmentId: 3, designationName: 'Angular Developer' }
  ];

  // Helper: LocalStorage se list nikalne ke liye
  private getLocalEmployeesList(): any[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  // 1. Live Departments load karne ka function
  getDepartments(): Observable<any> {
    return of({ data: this.departments });
  }

  // 2. Department ID ke basis par Designations load karne ka function
  getDesignationsByDeptId(deptId: number): Observable<any> {
    const filtered = this.designations.filter(d => d.departmentId === deptId);
    return of({ data: filtered });
  }

  // 3. New Employee Save ya Update karne ka logic
  createEmployee(obj: Employee): Observable<any> {
    let list = this.getLocalEmployeesList();
    
    if (obj.employeeId === 0) {
      // Create Mode: New unique id dekar push karo
      obj.employeeId = list.length > 0 ? Math.max(...list.map(e => e.employeeId)) + 1 : 1;
      list.push(obj);
    } else {
      // Update Mode: Purane record ko khojkar badlo
      const index = list.findIndex(e => e.employeeId === obj.employeeId);
      if (index !== -1) list[index] = obj;
    }
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    return of({ result: true });
  }

  // 4. Saare Employees ki list read karne ke liye (Table ke liye)
  getAllEmployees(): Observable<any> {
    const list = this.getLocalEmployeesList();
    // Frontend par Department aur Designation ka naam dikhane ke liye dynamic mapping
    const enrichedList = list.map(emp => {
      const dept = this.departments.find(d => d.departmentId === Number(emp.departmentId));
      const desig = this.designations.find(d => d.designationId === Number(emp.designationId));
      return {
        ...emp,
        departmentName: dept ? dept.departmentName : 'N/A',
        designationName: desig ? desig.designationName : 'N/A'
      };
    });
    return of({ data: enrichedList });
  }

  // 5. Single Employee ko ID se fetch karna (Edit Mode ke liye)
  getEmployeeById(id: number): Observable<any> {
    const list = this.getLocalEmployeesList();
    const emp = list.find(e => e.employeeId === id);
    return of({ data: emp });
  }

  // 6. Record Delete karne ke liye
  deleteEmployeeById(id: number): Observable<any> {
    let list = this.getLocalEmployeesList();
    list = list.filter(e => e.employeeId !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    return of({ result: true });
  }
}