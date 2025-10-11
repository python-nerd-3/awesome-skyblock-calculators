"use strict";

function percentize(x) {
    return 1 + x * 0.01
}

function mpm(mp, stat, mult) {
    return mult/100 * bonusMods[stat] * 719.28 * Math.log(1 + (0.0019 * mp)) ** 1.2
}

function camelToTitle(x) { // banger function name
    let broken = x.replace(/([A-Z])/g, " $1")
    return broken.charAt(0).toUpperCase() + broken.slice(1)
}

function genRow(powerStat) {
    let row = `<tr><td>${powerStat.name}</td>`

    let stoneName = ""
    if (powerStat.meta.stone != "NONE") {
        stoneName = camelToTitle(powerStat.meta.stoneDisplay)
        if (stoneName == "Fang- Tastic Chocolate Chip") {
            stoneName = "Fang-Tastic Chocolate Chip"
        }
    } else {
        stoneName = "None"
    }
    row += `<td>${stoneName}</td><td>`

    for (let i in powerStat.stats) {
        row += genStatDisplay(i, powerStat.stats[i])
    }
    row += "</td><td>"

    for (let i in powerStat.bonusStats) {
        row += genStatDisplay(i, powerStat.bonusStats[i])
    }
    row += `</td><td>${powerStat.meta.combatLevel}</td><td>${Math.round(100 * powerStat.score) / 100}</td></tr>`
    return row
}

function genStatDisplay(stat, val) {
    val = Math.round(val)
    if (val != 0) {
        let statName = stat == "bas" ? "Bonus Attack Speed" : camelToTitle(stat)
        return `<div class="wiki-${statColors[stat]} stat"><img src="./assets/stats/${stat}.png" class="stat-image">${val} ${statName}</div>`
    } else {
        return ""
    }
}

function bracketBas(x, shortbow) {
    x = Math.min(x, 100)
    let bracket = shortbow ? shortbowBrackets : swordBrackets
    for (let i in bracket) {
        if (parseInt(i) > x) {
            return bracket[i] // probably a better way to do this
        }
    }
}

function calculate() {
    $("#error").html("")
    $("table").hide()
    $("tbody").html(`<tr>
            <th>Name</th>
            <th>Stone</th>
            <th title="Stats that affect your DPS" class="dashed">Main Stats</th>
            <th title="Stats that do not affect your DPS (and Ferocity)" class="dashed">Other Stats</th>
            <th>Combat Level</th>
            <th title="How much more damage your weapon does than base, including your existing stats" class="dashed">Score</th>
        </tr>
    `)
    let mp = parseInt($("input[name=mp]").val())
    let strength = parseFloat($("input[name=strength]").val())
    let critDamage = parseFloat($("input[name=critDamage]").val())
    let bas = parseFloat($("input[name=bas]").val())
    let shortbow = $("input[name=shortbow")[0].checked
    let tester = [mp, strength, critDamage, bas]
    if (tester.some(x => isNaN(x) || x < 0)) { // is there a better way to do this?
        $("#error").html("Invalid input")
        return
    }
    if (strength >= 120 && critDamage >= 225 && mp <= 100) {
        $("#error").html(shortbow ? "Juju non" : "Superior non")
    }
    let powerStats = []
    for (let i of powers) {
        let ind = powerStats.push({
            "name": i.name,
            "meta": i,
            "stats": {
                "strength": 0,
                "critDamage": 0,
                "bas": 0
            },
            "bonusStats": {}
        }) - 1
        for (let j in i.stats) {
            if (["strength", "critDamage", "bas"].includes(j)) {
                powerStats[ind].stats[j] = mpm(mp, j, i.stats[j])
            } else {
                powerStats[ind].bonusStats[j] = mpm(mp, j, i.stats[j])
            }
        }

        for (let j in i.flat) {
            if (["strength", "critDamage", "bas"].includes(j)) {
                powerStats[ind].stats[j] = powerStats[ind].stats[j] ? powerStats[ind].stats[j] + i.flat[j] : i.flat[j]
            } else {
                powerStats[ind].bonusStats[j] = powerStats[ind].bonusStats[j] ? powerStats[ind].bonusStats[j] + i.flat[j] : i.flat[j]
            }
        }
        powerStats[ind]["score"] = percentize(strength + powerStats[ind].stats["strength"]) * percentize(critDamage + powerStats[ind].stats["critDamage"]) * bracketBas(bas + powerStats[ind]["stats"]["bas"], shortbow)
    }

    powerStats.sort((a, b) => b.score - a.score)
    for (let i in powers) {
        $("tbody").append(genRow(powerStats[i]))
    }
    $("table").show()
}  