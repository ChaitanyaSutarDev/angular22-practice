import { Component,OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CurrencyPipe,FormsModule],
  selector: 'app-sip-calculator',
  styleUrl: './sip-calculator.css',
  templateUrl: './sip-calculator.html',
})
export class SipCalculator implements OnInit {

  ngOnInit():void{
    this.calculateReturn();
  }
  title:string="SIP Investment Calculator"; 
  
  //input parameter
  monthlyAmount:number=5000
  investmentPeriod:number=10 // in year 
  ExpextedReturn:number=12;  // in percentage 
  // for safe navigation demo
  fundName:string|null=null;
  
  buttonToolTip:string=this.monthlyAmount <= 0? "monthlyAmount is zero & less than zero":"Click to recalculate with current values";
  // calculate result

  totalInvestment:number=0   //this.monthlyAmount*12*this.investmentPeriod;
  maturityAmount:number=0    //1162000;
  estimateReturn:number=0    //this.maturityAmount-this.totalInvestment;

  CalculateYearlyInvestmentAmount(){
  let yearlyInvestmentAmount= this.monthlyAmount*12;
    return yearlyInvestmentAmount;
  }
  calculateReturn():void{
    console.log("clicked calculate return");

    // . Calculate total investment
    this.totalInvestment=this.monthlyAmount*12*this.investmentPeriod;


    // simplified sip calculation 

    // . Calculate monthly interest rate
    const monthlyRate=this.ExpextedReturn/12/100;
    console.log("monthlyRate formula:-ExpextedReturn'8'/12/100 ",monthlyRate);
    
    // . Calculate total months
    const months=this.investmentPeriod*12 ;
    console.log("months",months);
    

    // using compound interest formula for sip

    // calculate maturity amount
    if(this.monthlyAmount===0){
      this.maturityAmount=this.totalInvestment
    }
    else{
      const compoundfactor=Math.pow(1+monthlyRate,months);
    console.log("compoundfactor",compoundfactor);
    
    this.maturityAmount=Math.round(this.monthlyAmount * ((compoundfactor-1)/monthlyRate)
    *(1+monthlyRate))

    console.log("maturityAmount",this.maturityAmount);
  }
    
    // Calculate estimated returns
    this.estimateReturn = this.maturityAmount-this.totalInvestment
    console.log("this.estimateReturn",this.estimateReturn); 
   
  }


  // counter for incresing and decresing amount,year,percentage
  adjustAmount(amount:number):void{
    this.monthlyAmount=Math.max(0,this.monthlyAmount+amount);
    this.calculateReturn();
  }
  adjustYear(year:number):void{
    this.investmentPeriod=Math.max(0,this.investmentPeriod+year)
    this.calculateReturn();
  }
   adjustReturn(percent:number):void{
    this.ExpextedReturn=Math.max(0,this.ExpextedReturn+percent)
    this.calculateReturn()
  }


  // update input fields monthly,expectedReturn,investmentPeriod 

  //monthlyAmount
  //  updateMonthlyAmount(event:Event):void{
  //   const target=event.target as HTMLInputElement;
  //   const value:number= +target.value;
  //   if(isNaN(value) ){
  //     this.monthlyAmount=0;
  //   }else{
  //     this.monthlyAmount=value   
  //   }
  // }

  //investmentPeriod
  // updatePeriodMethod(event:Event):void{
  //   const target=event.target as HTMLInputElement;
  //   const value:number= +target.value;
  //   if(isNaN(value) || value<1){
  //     this.investmentPeriod=1;
  //   }else{
  //     this.investmentPeriod=value
  //   }
  // }

  // expected returns 
  // updateExpectedReturn(event:Event):void{
  //   const target=event.target as HTMLInputElement;
  //   const value= +target.value;
  //   if(isNaN(value) || value<1){
  //     this.ExpextedReturn =1;
  //   }else{
  //     this.ExpextedReturn=value;
  //   }
  // }

  // applying change event 
  
  
  onPeriodComplet(event:Event):void{
    // console.log("change event occur "); 
  }

  // using focus and blur event 
  currentlyEditing:string="";

  onFieldFocus(fieldName:string):void{
    this.currentlyEditing=fieldName
  }

  onFieldBlur():void{
    this.currentlyEditing=" "
  }

}
