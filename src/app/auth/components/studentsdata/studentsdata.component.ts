import { Component, OnInit } from '@angular/core';
import { AppserviceService } from 'src/app/services/appservice.service';
import { ExcelService } from 'src/app/services/excel.service';

@Component({
  selector: 'app-studentsdata',
  templateUrl: './studentsdata.component.html',
  styleUrls: ['./studentsdata.component.css']
})
export class StudentsdataComponent implements OnInit {

  students: any = [];

  is_operation_in_progress: boolean = false;
  constructor(private appService: AppserviceService, private excelService: ExcelService) { }

  ngOnInit() {
    this.getStudentsData();
  }

  async getStudentsData() {
    this.is_operation_in_progress = true;
    const token = "asdfgh"; //await (await this.appService.fireauth.currentUser).getIdToken();
    this.appService.getRequest('/pv/get-students-data', token).subscribe(response=>{
      this.is_operation_in_progress = false;
      if(response.status === true){
        this.students = response.data;
      }
      else {
        //this.appService.showAlert('Err', 'Unable to com')
        console.log(response.msg);
      }
    }, (e)=> {
      this.is_operation_in_progress = true;
      console.log(e);
      setTimeout(()=>{
        this.getStudentsData();
      }, 5000)
    })
  }

  exportToExcel() {
    this.excelService.exportAsExcelFile(this.students, 'students_data');
  }

}
