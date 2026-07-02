import { Pipe,PipeTransform } from "@angular/core";

@Pipe({
  name:'akash'
})

export class AkashPipe implements PipeTransform{
  transform(value:string,options:{
    max?:number,
    append?:string
  } ={}
  ):string{
    const {max=10,append="___"} = options;
    return value.length >max ? value.slice(0,max)+append:value;
  }
}