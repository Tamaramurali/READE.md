
// backend/calcEngine.js

function bondGrindingEnergy(tph, Wi) {
    if (!Wi) return { energy_kWh_per_t: 15, notes: ["Wi not provided, using default 15 kWh/t"] };
    // Simplified version of the provided logic
    const energy_kWh_per_t = Wi * 0.63; // Fallback factor
    return { energy_kWh_per_t, notes: [] };
}

function aiMediaConsumption(Ai, energy_kWh_per_t) {
    let kg_media_per_kWh = 0.01; // Default
    if (Ai && Ai > 0.02) {
        kg_media_per_kWh = 0.175 * Math.pow(Ai - 0.02, 2 / 3);
    }
    return { kg_media_per_t: kg_media_per_kWh * energy_kWh_per_t };
}

function waterMakeupDWP(tph) {
    const gal_per_min_total = (tph / 60) * 4;
    const m3_per_hr = gal_per_min_total * 0.00378541 * 60;
    return { makeup_m3_per_hr: m3_per_hr };
}


function runFullCalculation(inputs) {
    const grinding = bondGrindingEnergy(inputs.tph, inputs.Wi);
    const media = aiMediaConsumption(inputs.Ai, grinding.energy_kWh_per_t);
    const water = waterMakeupDWP(inputs.tph);

    return {
        energy_report: {
            specific_energy_kWh_per_t: grinding.energy_kWh_per_t,
            total_power_kW: grinding.energy_kWh_per_t * inputs.tph,
        },
        consumables_report: {
            media_consumption_kg_per_t: media.kg_media_per_t,
        },
        water_balance: {
            makeup_water_m3_per_hr: water.makeup_m3_per_hr,
        },
        assumptions: grinding.notes,
    };
}

module.exports = { runFullCalculation };
