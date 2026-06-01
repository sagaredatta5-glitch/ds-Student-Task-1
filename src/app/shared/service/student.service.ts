import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Ires, Istu } from '../model/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private editobj$:Subject<Istu> = new Subject<Istu>()

  editobservable = this.editobj$ as Observable<Istu>

studentsArr = [
  {
    id: '901',
    name: 'Aarav Sharma',
    course: 'Computer Science',
    email: 'aarav.sharma@gmail.com',
    contact: '9876111111'
  },
  {
    id: '902',
    name: 'Diya Patel',
    course: 'Information Technology',
    email: 'diya.patel@gmail.com',
    contact: '9876222222'
  },
  {
    id: '903',
    name: 'Kabir Singh',
    course: 'Mechanical Engineering',
    email: 'kabir.singh@gmail.com',
    contact: '9876333333'
  },
  {
    id: '904',
    name: 'Ananya Verma',
    course: 'Electronics Engineering',
    email: 'ananya.verma@gmail.com',
    contact: '9876444444'
  },
  {
    id: '905',
    name: 'Vihaan Joshi',
    course: 'Civil Engineering',
    email: 'vihaan.joshi@gmail.com',
    contact: '9876555555'
  }
];

  constructor() { }

onedit(editobj:Istu){
  this.editobj$.next(editobj)
}


fetchdata():Observable<Istu[]>{
return of(this.studentsArr)
}


onaddstud(stud:Istu):Observable<Ires<Istu>>{
  this.studentsArr.push(stud)
  return of({
    msg:'Student Info Added Successfully!!!' , 
    data:stud
  })
}

onemovestud(stud:string):Observable<Ires<Istu>>{
  let getindex = this.studentsArr.findIndex(t=>t.id===stud)
  let remid = this.studentsArr.splice(getindex,1)
  return of ({
    msg:`Student Info Removed Successfully!!!`,
    data:remid[0]
  })
}

updatedobj(update:Istu):Observable<Ires<Istu>>{
  let getindex = this.studentsArr.findIndex(t=>t.id===update.id)
  this.studentsArr[getindex]=update
  return of ({
    msg:`Student Updated Successfully!!!`,
    data:update
  })
}

}
