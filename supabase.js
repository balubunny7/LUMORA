
const SUPABASE_URL = "https://jztyrmagziclekvdicvh.supabase.co";
const SUPABASE_KEY = "sb_publishable_cQcVRRkgU1Mgl7CpiWBzNA_J9p3LjYy";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Lumora connected to Supabase!");
