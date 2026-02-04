import {readFile,writeFile} from 'fs/promises';
import {join} from "path";
const filePath=join('./products.json');



export async function getData(){
const data=await readFile (filePath,'utf-8');
return JSON.parse(data)
}
export async function addData(){
    await writeFile(filePath,JSON.stringify(data,null,2))
}