import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istu } from '../../model/student';
import { StudentService } from '../../service/student.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  @ViewChild('studform') studform!:NgForm

  geteditobj!:Istu
  isineditmode:boolean=false
  constructor(private _studservice:StudentService,private _snackbar:SnackbarService) { }

  ngOnInit(): void {
this._studservice.editobservable
.subscribe({
  next:data=>{
    this.studform.form.patchValue(data)
    this.isineditmode=true,
    this.geteditobj=data
  }
})

  }

  onsubmit(){
    if(this.studform.valid){
      let studobj:Istu={
        ...this.studform.value,
        id:Date.now().toString()
      }
this._studservice.onaddstud(studobj)
.subscribe({
  next:data=>{
    this._snackbar.opensnackbar(data.msg)
    this.studform.reset()
  },
  error:err=>{
    console.log(err);
    
  }
})

    }
  }

  onupdate(){
    if(this.studform.valid){
      let updatedobj:Istu={
        ...this.studform.value,
        id:this.geteditobj.id
      }
      this._studservice.updatedobj(updatedobj)
      .subscribe({
        next:data=>{
          this._snackbar.opensnackbar(data.msg)
          this.isineditmode=false,
          this.studform.reset()
        }
      })
    }
  }

}
