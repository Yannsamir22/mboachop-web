import {readProjectFile} from "../helpers"

export const readData = (name: string): unknown => 
      JSON.parse(readProjectFile(`public/data/${name}`))