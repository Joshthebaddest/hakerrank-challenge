<?php

/*
 * Complete the 'miniMaxSum' function below.
 *
 * The function accepts INTEGER_ARRAY arr as parameter.
 */

function miniMaxSum($arr) {
    sort($arr);
    
    $minSum = array_sum(array_slice($arr, 0, 4));
    
    $maxSum = array_sum(array_slice($arr, -4));
    
    echo $minSum . " " . $maxSum . "\n";
}


$arr_temp = rtrim(fgets(STDIN));

$arr = array_map('intval', preg_split('/ /', $arr_temp, -1, PREG_SPLIT_NO_EMPTY));

miniMaxSum($arr);
