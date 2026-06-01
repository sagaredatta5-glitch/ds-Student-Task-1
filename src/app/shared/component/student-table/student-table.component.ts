import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../service/student.service';
import { Istu } from '../../model/student';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

studentarry:Array<Istu> = []

  constructor(private _studentservice:StudentService, private _snackbar:SnackbarService, private _matdilog:MatDialog) { }

  ngOnInit(): void {
    this._studentservice.fetchdata()
    .subscribe({
      next:data=>{
        this.studentarry=data
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }

  onremove(studid:string){
let congimt = new MatDialogConfig()
congimt.width='400px',
congimt.data=`Are You Sure Remove Data`,
congimt.disableClose=true


let matdilog = this._matdilog.open(GetconfirmationComponent,congimt)
matdilog.afterClosed().subscribe(isconfirm=>{
  if(isconfirm){
this._studentservice.onemovestud(studid)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
      },
      error:err=>{
        this._snackbar.opensnackbar(err)
      }
    })
  }
})


    
  }

  onedit(estud:Istu){
    this._studentservice.onedit(estud)
  }

}
