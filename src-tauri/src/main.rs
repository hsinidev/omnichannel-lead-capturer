// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod db;
mod commands;

use tauri::Manager;

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let app_data_dir = app.path().app_data_dir().ok();
            let db_state = db::initialize_database(app_data_dir);
            app.manage(db_state);
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::fetch_captured_leads,
            commands::trigger_instant_outreach,
            commands::export_leads_dossier,
            commands::simulate_inbound_lead,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
