import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CommonModule,CurrencyPipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  salesValue:number=130000;
  targetValue:number=100000;

  performance:string='Avarage'; // poor,avarage,excellent
  isActive:boolean=true;
  statusColor:string='green';
  
  // employee data for list demonstration

  employees:{id:number,name:string,role:string,salary:number}[]=
  [
    {id:1,name:'chaitu sutar',role:'Angular-developer',salary:100000},
    {id:2,name:'pratap',role:'QA',salary:80000},
    {id:3,name:'cvarkhya',role:'Police',salary:70000},
    {id:4,name:'arjun',role:'Data-Analyst',salary:78000},
    {id:5,name:'Ananya',role:'Python-developer',salary:60000},
    {id:6,name:'sharyu',role:'React-developer',salary:50000},
  ]

  // format values amount like 1L,75k
  formatAmount(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(amount);
  }

  // setting color to the properties 
  getPerformanceColor():string
{
  const percentage=this.salesValue/this.targetValue*100;
  if(percentage <= 60){
    return 'danger';
  }else if(percentage < 80){
    return 'warning';
  }else{
    return 'success';
  }
}

// warning if sales below 50%
shouldShowWarning():boolean{
  const percentage=this.salesValue/this.targetValue*100;
  return percentage < 50;
}

getHighPerformar():{id:number,name:string,role:string,salary:number}[]{
  return this.employees.filter(emp=>emp.salary>75000);
}

}
