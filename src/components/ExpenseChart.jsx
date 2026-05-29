import {

PieChart,
Pie,
Cell,
ResponsiveContainer

}
from
"recharts";

const colors=[

"#1d64e6",
"#27ae60",
"#f39c12",
"#e74c3c"

];

export default function ExpenseChart({

categorias

}){

return(

<div className="chart">

<h2>

Gastos

</h2>

<ResponsiveContainer
width="100%"
height={250}
>

<PieChart>

<Pie

data={categorias}

dataKey="gastoActual"

nameKey="nombre"

>

{

categorias.map(
(_,i)=>

<Cell
key={i}
fill={
colors[
i%
colors.length
]
}
/>

)

}

</Pie>

</PieChart>

</ResponsiveContainer>

</div>

);

}