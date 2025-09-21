<?php

/*
 * Complete the 'timeConversion' function below.
 *
 * The function is expected to return a STRING.
 * The function accepts STRING s as parameter.
 */

function timeConversion($s) {
    // Write your code here
    $period = substr($s, -2);
    
    $time = substr($s, 0, 8);
    
    list($hour, $minute, $second) = explode(":", $time);
    
    if ($period == "AM") {
        if ($hour == "12") $hour = "00";
    } else {
        if ($hour != "12") $hour = str_pad((int)$hour + 12, 2, "0", STR_PAD_LEFT);
    }
    
    return "$hour:$minute:$second";

}

$fptr = fopen(getenv("OUTPUT_PATH"), "w");

$s = rtrim(fgets(STDIN), "\r\n");

$result = timeConversion($s);

fwrite($fptr, $result . "\n");

fclose($fptr);
