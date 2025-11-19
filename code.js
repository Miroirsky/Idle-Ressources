$(document).ready(function() {
    var logs = 200;
    var money = 500;
    var logPlus = 1;
    var autoLogPlus = 0;
    var autoChopperPrice = 100;
    var logPrice = 1;
    var wood = 0;
    var woodCost = 5;
    var woodPrice = 10;
    var menu;

    setInterval(function() {
        logs += autoLogPlus;
        changeInventory();
        changeMarket();
    }, 1000);

    changeInventory();
    changeMarket();

    $("#chop").click(function() {
        logs += logPlus;
        changeInventory();
        changeMarket();
    });

    $("#sell-log-1").click(function() {
        if (logs >= 1) {
            logs -= 1;
            money += logPrice;
            changeInventory();
            changeMarket();
        }
    });
    $("#sell-log-10").click(function() {
        if (logs >= 10) {
            logs -= 10;
            money += logPrice * 10;
            changeInventory();
            changeMarket();
        }
    });
    $("#sell-log-all").click(function() {
        if (logs > 0) {
            money += logPrice * logs;
            logs = 0;
            changeInventory();
            changeMarket();
        }
    });
    
    $("#craft-wood-1").click(function() {
        if (logs >= woodCost) {
            logs -= woodCost;
            wood += 1;
            changeInventory();
            changeMarket();
        }
    });
    $("#craft-wood-10").click(function() {
        if (logs >= woodCost * 10) {
            logs -= woodCost * 10;
            wood += 10;
            changeInventory();
            changeMarket();
        }
    });
    $("#craft-wood-all").click(function() {
        if (logs >= Math.floor(logs / woodCost) * woodCost) {
            wood += Math.floor(logs / woodCost);
            logs -= Math.floor(logs / woodCost) * woodCost;
            changeInventory();
            changeMarket();
        }
    });

    $("#sell-log-1").click(function() {
        if (logs >= 1) {
            logs -= 1;
            money += logPrice;
            changeInventory();
            changeMarket();
        }
    });
    $("#sell-log-10").click(function() {
        if (logs >= 10) {
            logs -= 10;
            money += logPrice * 10;
            changeInventory();
            changeMarket();
        }
    });
    $("#sell-log-all").click(function() {
        if (logs > 0) {
            money += logPrice * logs;
            logs = 0;
            changeInventory();
            changeMarket();
        }
    });

    $("#sell-wood-1").click(function() {
        if (wood >= 1) {
            wood -= 1;
            money += woodPrice;
            changeInventory();
            changeMarket();
        }
    });
    $("#sell-wood-10").click(function() {
        if (wood >= 10) {
            wood -= 10;
            money += woodPrice * 10;
            changeInventory();
            changeMarket();
        }
    });
    $("#sell-wood-all").click(function() {
        if (wood > 0) {
            money += woodPrice * wood;
            wood = 0;
            changeInventory();
            changeMarket();
        }
    });

    $("#auto-chopper").click(function() {
        if (money >= autoChopperPrice) {
            money -= autoChopperPrice;
            autoLogPlus++;
            $("#auto-chopper").html("Buy 1 Auto Chopper for $" + autoChopperPrice);
            changeInventory();
            changeMarket();
        }
    });

    $("#visit").click(function() {
        menu = switchMenu("marketplace");
        changeMarket();
    });

    $("#visit-upgrades").click(function() {
        menu = switchMenu("upgrades");
        changeMarket();
    });

    $("#visit-crafting").click(function() {
        menu = switchMenu("crafting");
        changeMarket();
    });

    $(".return").click(function() {
        menu = switchMenu("main");
        changeMarket();
    });

    function changeInventory() {
        $("#money").html("Money: $" + money);
        $("#log").html("Logs: " + logs);
        $("#wood").html("Wood: " + wood);
    }

    function changeMarket() {
        if (logs > 0) {
            $("#sell-log-all").css("display", "block");
        } else {
            $("#sell-log-all").css("display", "none");
        }
        if (logs >= 1) {
            $("#sell-log-1").css("display", "block");
        } else {
            $("#sell-log-1").css("display", "none");
        }
        if (logs >= 10) {
            $("#sell-log-10").css("display", "block");
        } else {
            $("#sell-log-10").css("display", "none");
        }

        if (money >= autoChopperPrice) {
            $("#auto-chopper").css("display", "block");
        } else {
            $("#auto-chopper").css("display", "none");
        }

        if (logs >= woodCost) {
            $("#craft-wood-1").css("display", "block");
        } else {
            $("#craft-wood-1").css("display", "none");
        }
        if (logs >= woodCost * 10) {
            $("#craft-wood-10").css("display", "block");
        } else {
            $("#craft-wood-10").css("display", "none");
        }
        if (logs >= woodCost) {
            $("#craft-wood-all").css("display", "block");
            $("#craft-wood-all").html("Craft Max Wood for " + Math.floor(logs / woodCost) * woodCost + " Logs");
        } else {
            $("#craft-wood-all").css("display", "none");
        }
    }

    function switchMenu(menu) {
        $(".menu").children().css("display", "none");
        $("." + menu).css("display", "block");
        return menu;
    }
});