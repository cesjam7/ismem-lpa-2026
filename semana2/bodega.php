<?php
$bodega = [
    ["producto" => "Arroz", "precio" => 4.5, "stock" => 12],
    ["producto" => "Azucar", "precio" => 3.8, "stock" => 3],
    ["producto" => "Aceite", "precio" => 12.5, "stock" => 8],
    ["producto" => "Leche", "precio" => 5.2, "stock" => 2],
    ["producto" => "Pan", "precio" => 0.5, "stock" => 20],
    ["producto" => "Queso", "precio" => 18, "stock" => 4]
];
$total = 0;

$producto_menor = "";
$precio = 99999999999;

$producto_mas_stock = "";
$stock = 0;

for ($i = 0; $i < count($bodega); $i++) {
    $total += $bodega[$i]["precio"] * $bodega[$i]["stock"];

    if ($bodega[$i]["precio"] < $precio) {
        $producto_menor = $bodega[$i]["producto"];
        $precio = $bodega[$i]["precio"];
    }

    if ($bodega[$i]["stock"] > $stock) {
        $producto_mas_stock = $bodega[$i]["producto"];
        $stock = $bodega[$i]["stock"];
    }
}

echo "El valor total de la bodega es: $" . $total;
echo "\n";
echo "El producto con el precio menor es: " . $producto_menor;
echo "\n";
echo "El producto con el stock mayor es: " . $producto_mas_stock;