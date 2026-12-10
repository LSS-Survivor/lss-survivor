// ==UserScript==
// @name         LSS-Survivor
// @namespace    lss-survivor
// @version      3.0.9
// @description  Zusatzskript für leitstellenspiel.de: Alarmierung, Verband-First-Responder, Sprechwünsche, Belohnungen, Einkauf und Realbau (echte Wachen aus OpenStreetMap)
// @author       LSS-Survivor
// @homepageURL  https://github.com/LSS-Survivor/lss-survivor
// @supportURL   https://discord.gg/FXnQf5uScx
// @updateURL    https://raw.githubusercontent.com/LSS-Survivor/lss-survivor/main/lss-survivor.user.js
// @downloadURL  https://raw.githubusercontent.com/LSS-Survivor/lss-survivor/main/lss-survivor.user.js
// @match        https://www.leitstellenspiel.de/
// @match        https://www.leitstellenspiel.de/#*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @grant        GM_notification
// @connect      overpass-api.de
// @connect      api.lss-manager.de
// @connect      overpass.private.coffee
// @connect      maps.mail.ru
// @connect      discord.com
// @connect      discordapp.com
// @connect      api.telegram.org
// ==/UserScript==

// Hinweis: Laut AGB (§ 3.5) sind automatisierende Skripte verboten – Nutzung auf eigenes Risiko.
// Startet im TESTMODUS: zeigt nur an, was es tun würde.

(function () {
  'use strict';
  if (window.__LSSBOT_LOADED) return;
  window.__LSSBOT_LOADED = true;

  const REQ = {"firetrucks":[0,1,6,7,8,9,17,18,19,20,21,22,23,24,25,26,30,37,87,88,89,90,107,163,166,187,188],"water_damage_pump":[0,1,6,7,8,9,17,18,19,20,21,22,23,24,25,26,30,37,87,88,89,90,107,163,166,187,188],"platform_trucks":[2],"battalion_chief_vehicles":[3,34,78,128,129],"mobile_command_vehicles":[34,78,129],"heavy_rescue_vehicles":[4,30,47,90,162,163],"oneof_fire_engine_or_rescue":[0,1,4,6,7,8,9,17,18,19,20,21,22,23,24,25,26,30,37,47,87,88,89,90,107,162,163,166,187,188],"oneof_fire_engine_or_rescue_or_oil_equipment":[0,1,4,6,7,8,9,10,17,18,19,20,21,22,23,24,25,26,30,37,47,49,87,88,89,90,107,162,163,166,187,188],"mobile_air_vehicles":[5,48],"water_tankers":[11,13,14,15,16,62,143],"gwoil":[10,49],"gwmess":[12],"hazmat_vehicles":[27,77],"hazmat_dekon":[53,54],"height_rescue_units":[33,158],"fwk":[57],"ventilation":[114,115,116],"drone":[125,126,127,128,129],"railway_fire":[162,163,164],"brush_truck":[187,188],"wildfire_equipment":[190,191,192],"water_carrier":[117,120,121,189],"arff":[75],"rettungstreppe":[76],"gw_werkfeuerwehr":[83],"ulf":[84],"teleskopmast":[85],"turboloescher":[86],"energy_supply":[110,111,175,179],"energy_supply_2":[112,113,180],"animal_rescue":[185,186],"care_equipment":[130,133,139,142],"care_helpers":[131,130],"food_helpers":[140,138],"ambulances":[28,73,74],"gw_san":[60],"seg_elw":[59],"rescue_dog_units":[91,92],"lift":[156,157],"boats":[66,67,68,70,71],"diver_units":[63,69],"water_rescue":[64],"coastal_helicopter":[161],"coastal_boat_large":[159],"oneof_coastal_rescue_boat_or_boat_large":[159,160],"police_cars":[32,103],"police_service_group_leader":[103],"oneof_police_patrol_or_motorcycle":[32,103,95],"oneof_police_patrol_or_civil_patrol":[32,103,98],"oneof_police_patrol_or_civil_patrol_or_motorcycle":[32,103,95,98],"civil_patrolcar":[98],"police_motorcycle":[95],"highway_police":[184],"k9":[94],"police_speaker":[165],"police_horse":[134,135,136],"police_helicopters":[61,156],"helicopter_bucket":[96],"grukw":[50],"lebefkw":[35],"gefkw":[52],"fukw":[51],"wasserwerfer":[72],"sek":[79,80],"mek":[81,82],"thw_gkw":[39],"thw_mtwtz":[40],"thw_mzkw":[41],"thw_lkw":[42],"thw_brmg_r":[43],"thw_dle":[44],"heavy_rescue":[109],"pump":[101,102],"thw_command":[144],"thw_command_2":[145],"thw_command_3":[147],"thw_command_4":[148],"thw_command_trailer":[146],"thw_bridge_construction_equipment":[181],"thw_bridge_construction_crane":[182],"thw_bridge_construction_trailer":[183],"disaster_response_technology_equipment":[171],"disaster_response_technology_crew":[173],"disaster_response_technology_trailer":[174],"mountain":[149,150],"mountain_equipment":[149,150],"mountain_command":[151],"mountain_atv":[152],"mountain_snow":[154],"mountain_height_rescue":[158,155]};
  const PATIENT_VEH = {"nef":[29,74,149,31,157,193],"rth":[31,157,193],"ktw":[38,58],"itw":[97,193],"lna":[55],"orgl":[56]};
  const CAPTIONS = {"seenotrettung":"oneof_coastal_rescue_boat_or_boat_large","löschfahrzeug":"firetrucks","löschfahrzeuge":"firetrucks","lf":"firetrucks","feuerlöschpumpe":"water_damage_pump","feuerlöschpumpen":"water_damage_pump","tragehilfe":"firetrucks","drehleiter":"platform_trucks","drehleitern":"platform_trucks","dlk 23":"platform_trucks","elw 1":"battalion_chief_vehicles","einsatzleitwagen 1":"battalion_chief_vehicles","elw 2":"mobile_command_vehicles","einsatzleitwagen 2":"mobile_command_vehicles","einsatzleiter 1":"battalion_chief_vehicles","einsatzleiter 2":"mobile_command_vehicles","funkstreifenwagen oder polizeimotorrad":"oneof_police_patrol_or_motorcycle","funkstreifenwagen oder polizeimotorräder":"oneof_police_patrol_or_motorcycle","funkstreifenwagen oder zivilstreifenwagen":"oneof_police_patrol_or_civil_patrol","rüstwagen":"heavy_rescue_vehicles","rüstwagen oder hlf":"heavy_rescue_vehicles","rw":"heavy_rescue_vehicles","löschfahrzeug oder rüstwagen":"oneof_fire_engine_or_rescue","löschfahrzeuge oder rüstwagen":"oneof_fire_engine_or_rescue","gw-a":"mobile_air_vehicles","gw-atemschutz":"mobile_air_vehicles","schlauchwagen":"water_tankers","sw 2000":"water_tankers","sw 1000":"water_tankers","gw-l2 wasser":"water_tankers","gw-l2-wasser":"water_tankers","gw-öl":"gwoil","gw-mess":"gwmess","gw-messtechnik":"gwmess","gw-gefahrgut":"hazmat_vehicles","dekon-p":"hazmat_dekon","gw-höhenrettung":"height_rescue_units","fwk":"fwk","feuerwehrkran":"fwk","feuerwehrkräne":"fwk","lüfter":"ventilation","gw-lüfter":"ventilation","drohneneinheit":"drone","drohneneinheiten":"drone","bahnrettungsfahrzeug":"railway_fire","bahnrettungsfahrzeuge":"railway_fire","tlf-w":"brush_truck","gw-waldbrand":"wildfire_equipment","flf":"arff","flugfeldlöschfahrzeug":"arff","flugfeldlöschfahrzeuge":"arff","rettungstreppe":"rettungstreppe","rettungstreppen":"rettungstreppe","gw-werkfeuerwehr":"gw_werkfeuerwehr","ulf mit löscharm":"ulf","teleskopmast":"teleskopmast","teleskopmasten":"teleskopmast","tm 50":"teleskopmast","turbolöscher":"turboloescher","nea50":"energy_supply","nea 50":"energy_supply","nea200":"energy_supply_2","nea 200":"energy_supply_2","gw-tierrettung":"animal_rescue","betreuungs- und verpflegungsausstattung":"care_equipment","betreuungshelfer":"care_helpers","verpflegungshelfer":"food_helpers","rtw":"ambulances","gw-san":"gw_san","elw 1 (seg)":"seg_elw","rettungshundestaffel":"rescue_dog_units","rettungshundestaffeln":"rescue_dog_units","rettungshundestaffel/n":"rescue_dog_units","hubschrauber mit winde":"lift","boot":"boats","boote":"boats","gw-taucher":"diver_units","gw-wasserrettung":"water_rescue","gw-taucher oder tauchkraftwagen":"diver_units","funkstreifenwagen":"police_cars","streifenwagen":"police_cars","fustw":"police_cars","funkstreifenwagen (dgl)":"police_service_group_leader","fustw (dgl)":"police_service_group_leader","funkstreifenwagen (dienstgruppenleitung)":"police_service_group_leader","zivilstreifenwagen":"civil_patrolcar","polizeimotorrad":"police_motorcycle","polizeimotorräder":"police_motorcycle","fustw (ap)":"highway_police","dhufükw":"k9","diensthundeführerkraftwagen":"k9","laukw":"police_speaker","polizeipferd":"police_horse","polizeipferde":"police_horse","polizeihubschrauber":"police_helicopters","außenlastbehälter (allgemein)":"helicopter_bucket","grukw":"grukw","lebefkw":"lebefkw","gefkw":"gefkw","fükw":"fukw","fükw (polizei)":"fukw","wasserwerfer":"wasserwerfer","wawe 10":"wasserwerfer","sek-fahrzeug":"sek","sek-fahrzeuge":"sek","mek-fahrzeug":"mek","mek-fahrzeuge":"mek","gkw":"thw_gkw","gerätekraftwagen":"thw_gkw","gerätekraftwagen (gkw)":"thw_gkw","mtw-tz":"thw_mtwtz","thw-einsatzleitung (mtw tz)":"thw_mtwtz","mzgw (fgr n)":"thw_mzkw","mzkw":"thw_mzkw","thw-mehrzweckkraftwagen (mzkw)":"thw_mzkw","lkw k9":"thw_lkw","lkw k 9":"thw_lkw","lkw kipper (lkw k 9)":"thw_lkw","brmg r":"thw_brmg_r","radlader (brmg r)":"thw_brmg_r","anh dle":"thw_dle","anhänger drucklufterzeugung":"thw_dle","mzgw sb":"heavy_rescue","schmutzwasserpumpe":"pump","schmutzwasserpumpen":"pump","anh swpu":"pump","fükw (thw)":"thw_command","fükomkw":"thw_command_2","fmkw":"thw_command_3","mtw fgr k":"thw_command_4","mtw-fgr k":"thw_command_4","anh füla":"thw_command_trailer","mzgw (fgr brb)":"thw_bridge_construction_equipment","mobilkran":"thw_bridge_construction_crane","mobilkräne":"thw_bridge_construction_crane","anh plattform (fgr brb)":"thw_bridge_construction_trailer","gw tesi":"disaster_response_technology_equipment","gw-tesi":"disaster_response_technology_equipment","mtw tesi":"disaster_response_technology_crew","mtw-tesi":"disaster_response_technology_crew","anh tesi":"disaster_response_technology_trailer","bergrettungsfahrzeug":"mountain","gw-bergrettung":"mountain_equipment","elw bergrettung":"mountain_command","atv":"mountain_atv","schneefahrzeug":"mountain_snow","schneefahrzeuge":"mountain_snow","höhenrettung (bergrettung)":"mountain_height_rescue","hubschrauber (seenotrettung)":"coastal_helicopter","seenotrettungskreuzer":"coastal_boat_large","seenotrettungsboot":"oneof_coastal_rescue_boat_or_boat_large","seenotrettungsboot oder seenotrettungskreuzer":"oneof_coastal_rescue_boat_or_boat_large","nef":"nef","notarzt":"nef","rth":"rth","ktw":"ktw","itw":"itw","lna":"lna","kdow-lna":"lna","orgl":"orgl","kdow-orgl":"orgl"};
  const SPECIAL = new Set(["foam_needed", "min_pump_speed", "personnel_educations", "water_needed"]);
  const DEFAULT_WATER = {"0":2000,"1":1000,"6":1000,"7":1000,"8":1000,"9":1000,"17":1000,"18":1000,"19":1000,"20":1000,"21":1000,"22":1000,"23":1000,"24":1000,"25":1000,"26":1000,"30":1600,"37":1000,"87":4000,"88":1000,"89":1000,"90":1000,"107":1000,"163":1000,"166":1000,"187":1000,"188":1000,"121":10000,"189":10000,"120":5000};
  const KEY_LABELS = {"ambulances":"RTW","animal_rescue":"GW-Tierrettung","arff":"FLF","battalion_chief_vehicles":"ELW 1","boats":"Boote","brush_truck":"TLF-W","bucket_only_if_needed":"Außenlastbehälter (allgemein) (nur wenn aktiver Ausbau vorhanden)","care_affected_people_max":"Kommt später","care_affected_people_min":"Kommt später","care_includes_staff_members":"Kommt später","civil_patrolcar":"Zivilstreifenwagen","coastal_boat_large":"Seenotrettungskreuzer","coastal_helicopter":"Hubschrauber (Seenotrettung)","disaster_response_technology_crew":"MTW TeSi","disaster_response_technology_equipment":"GW TeSi","disaster_response_technology_trailer":"Anh TeSi","diver_units":"GW-Taucher oder Tauchkraftwagen","drone":"Drohneneinheiten","energy_supply":"NEA50","energy_supply_2":"NEA200","firetrucks":"Löschfahrzeuge","foam_needed":"Sonderlöschmittelbedarf","fukw":"FüKw (Polizei)","fwk":"Feuerwehrkräne","gefkw":"GefKw","grukw":"GruKw","gw_san":"GW-San","gw_werkfeuerwehr":"GW-Werkfeuerwehr","gwmess":"GW-Messtechnik","gwoil":"GW-Öl","hazmat_dekon":"Dekon-P","hazmat_vehicles":"GW-Gefahrgut","heavy_rescue":"MzGW SB","heavy_rescue_vehicles":"Rüstwagen","height_rescue_units":"GW-Höhenrettung","helicopter_bucket":"Außenlastbehälter (allgemein)","highway_police":"FuStW (AP)","k9":"DHuFüKW","k9_only_if_needed":"DHuFüKW (nur wenn aktiver Ausbau vorhanden)","lebefkw":"leBefKw","lift":"Hubschrauber mit Winde","max_civil_patrol_replace_police_cars":"Zivilstreifenwagen kann Funkstreifenwagen ersetzen","mek":"MEK-Fahrzeuge","mobile_air_vehicles":"GW-Atemschutz","mobile_command_vehicles":"ELW 2","mountain":"Bergrettungsfahrzeug","mountain_atv":"ATV","mountain_command":"ELW Bergrettung","mountain_equipment":"GW-Bergrettung","mountain_height_rescue":"Höhenrettung (Bergrettung)","mountain_snow":"Schneefahrzeuge","oneof_coastal_rescue_boat_or_boat_large":"Seenotrettungsboote oder Seenotrettungskreuzer","oneof_fire_engine_or_rescue":"Löschfahrzeuge oder Rüstwagen","oneof_fire_engine_or_rescue_or_oil_equipment":"Löschfahrzeuge, Rüstwagen oder Gerätwagen Öl","oneof_police_patrol_or_civil_patrol":"Funkstreifenwagen oder Zivilstreifenwagen","oneof_police_patrol_or_civil_patrol_or_motorcycle":"Funkstreifenwagen oder Zivilstreifenwagen oder Polizeimotorrad","oneof_police_patrol_or_motorcycle":"Streifenwagen oder Polizeimotorräder","platform_trucks":"Drehleitern","police_cars":"Funkstreifenwagen","police_helicopters":"Polizeihubschrauber","police_horse":"Polizeipferde","police_motorcycle":"Polizeimotorräder","police_service_group_leader":"Funkstreifenwagen (DGL)","police_speaker":"LauKw","pump":"Schmutzwasserpumpen","railway_fire":"Bahnrettungsfahrzeuge","rescue_dog_units":"Rettungshundestaffeln","rettungstreppe":"Rettungstreppen","seg_elw":"ELW 1 (SEG)","sek":"SEK-Fahrzeuge","teleskopmast":"Teleskopmasten","thw_bridge_construction_crane":"Mobilkräne","thw_bridge_construction_equipment":"MzGW (FGr BrB)","thw_bridge_construction_trailer":"Anh Plattform (FGr BrB)","thw_brmg_r":"BRmG R","thw_command":"FüKw (THW)","thw_command_2":"FüKomKW","thw_command_3":"FmKW","thw_command_4":"MTW FGr K","thw_command_trailer":"Anh FüLa","thw_dle":"Anh DLE","thw_gkw":"GKW","thw_lkw":"LKW K9","thw_mtwtz":"MTW-TZ","thw_mzkw":"MzGW (FGr N)","turboloescher":"Turbolöscher","ulf":"ULF mit Löscharm","ventilation":"Lüfter","wasserwerfer":"WaWe 10","water_carrier":"Großtankfahrzeug","water_damage_pump":"Feuerlöschpumpen","water_tankers":"Schlauchwagen","wildfire_equipment":"GW-Waldbrand","care_equipment":"Betreuungs-/Verpflegungsausstattung","care_helpers":"Betreuungshelfer","food_helpers":"Verpflegungshelfer","water_rescue":"GW-Wasserrettung","nef":"NEF","rth":"RTH","ktw":"KTW","itw":"ITW","lna":"LNA","orgl":"OrgL","Wasser (l)":"Wasser","Sonderlöschmittel (l)":"Sonderlöschmittel"};
  // THW-Personal („Fehlendes Personal: 6 THW-Einsatzkräfte“): Fahrzeuge mit großer Besatzung
  REQ.thw_personnel = [39, 41, 109, 40]; KEY_LABELS.thw_personnel = 'THW-Einsatzkräfte';
  REQ.itw = [97, 193]; KEY_LABELS.itw = 'ITW/ITH'; // ITH (Intensivtransporthubschrauber) darf Intensivverlegungen fliegen und ersetzt einen RTH
  CAPTIONS['reiterstaffel'] = 'police_horse'; CAPTIONS['reiterstaffeln'] = 'police_horse';

  // ================================================================== Einstellungen
  const DEFAULTS = {
    profil: 'gross',       // „gross“ = großes, eingespieltes Konto · „neu“ = neues Konto (Sparbesatzung, Aufbau-Modus, vorsichtige Käufe)
    spielgebiet: '',        // Bundesländer, in denen gespielt wird (z. B. „DE-HH,DE-SH“): nur dort teilen, kaufen, ausbauen, Neubau – leer = überall
    testmodus: true,
    pauseLeerlaufS: 5,
    anfragePauseMs: 300,
    // Alarmierung
    alarmieren: true,
    nurKomplett: true,
    volleKlassen: true,      // Klassen mit bis zu 10 Leuten auffüllen (Reserve)
    klassenraeume: true,     // fehlen Klassenräume, neue bauen
    verbandLehrgaenge: true, // freie Plätze in Verbandslehrgängen nutzen
    verbandLehrgangMaxCr: 500, // Credits pro Tag und Teilnehmer höchstens
    verbandMaxProLehrgang: 5,  // höchstens so viele eigene Leute pro Verbandslehrgang (Platz für andere)
    abziehen: true,        // hängende Einsätze aufgeben und Fahrzeuge abziehen
    rbPersonalWarten: 5,   // Realbau/Neubau pausiert, solange mehr als so viele Wachen Fahrzeuge ohne Personal haben
    ungenutztTage: 3,      // Fahrzeuge ohne Einsatz seit X Tagen melden und dort nichts nachkaufen
    verbandTeilen: false,  // Einsätze nach festen Verbandsregeln freigeben
    teilenNachMin: 0,      // nicht komplett bedienbare Einsätze nach so vielen Minuten freigeben (0 = sofort)
    bonusTage: false,     // Bonus-Tage (x2-Credit-Event): alle Einsätze außer reinem RD freigeben, offen 30 Min. (bis 5000 Cr) bzw. 1,5 Std.
    bonusBis: '',         // z. B. 30.11. 18:00 oder 18:00 – danach schaltet sich der Modus selbst aus (leer = bis ausgeschaltet)
    teilenMinCredits: 5000, // nur Einsätze ab so vielen Credits freigeben – kleinere macht der Bot selbst
    teilenEigeneFzg: 1,    // eigene Fahrzeuge bei freigegebenen Notfall-Einsätzen bis zur Endzeit (Verband: 1 LF/FuStW hinstellen, der Rest füllt der Verband; 0 = unbegrenzt)
    teilenMaxProStd: 10,
    teilenAuffuellenMin: 15, // so viele Minuten vor der Endzeit fehlende eigene Fahrzeuge nachschicken (Schlussfahrzeug weiter erst nach Ablauf)
    teilenSW: true,        // Sicherheitswachen (geplante Einsätze) immer freigeben
    umsetzen: true,        // ausgebildete Leute aus normalen Fahrzeugen in Sonderfahrzeuge setzen
    abziehenMin: 30,
    lukrativZuerst: true,
    maxEntfernungKm: 0,
    nachladen: true,
    nachladenMaxKm: 50,
    nefAb: 50,
    rthAb: 101,
    optionaleAb: 50,
    swVorlaufS: 900,
    swFrueh: true,         // geplante Einsätze: weit entfernte Fahrzeuge so früh losschicken, dass sie vor Beginn da sind
    swPufferMin: 10,       // so viele Minuten vor Beginn sollen sie ankommen
    swMaxVorlaufMin: 120,  // höchstens so lange vor Beginn wird etwas geschickt
    swFehltMeldung: true,  // geplante Einsätze: im Einsatz (nicht im Verbandschat) melden, was zum Beginn noch fehlt
    maxEinsaetzeProRunde: 0,
    ignorierteFahrzeuge: '',
    ignorierteEinsatztypen: '',
    autoWerben: true,
    sollAnheben: true,
    personalAusgleich: true,
    ausgleichMax: 10,
    fertigMeldungen: true,
    creditsSchutz: true,
    altModus: false,
    altMinStd: 2,           // Alteinsatz erst, wenn die Endzeit seit so vielen Stunden vorbei ist        // Alteinsatz-Modus: NUR freigegebene Verbandseinsätze mit abgelaufener Endzeit (eigene + mit Beteiligung) fertig machen
    eventModus: true,       // Verbands-Events: Event-Einsätze sofort voll bedienen (inkl. ELW), ohne Rückmeldung/Freigabe – Verbandsregel 3.6
    segElwAb: 5,           // ELW 1 (SEG) zu eigenen Einsätzen ab so vielen Patienten (0 = aus)
    segElwKm: 15,          // höchstens so weit entfernt
    autoAusbildung: false,
    ausbildungReserve: 300000,
    autoZuweisung: true,
    sparBesatzung: false,
    besatzungTauschen: true, // volle Fahrzeuge ohne nötige Ausbildung: Unausgebildete gegen freie Ausgebildete tauschen
    aufbauModus: false,    // neues Konto: Feuer-/Rettungs-/Polizeiwachen abwechselnd in Blöcken bauen, dazwischen erst ausstatten
    aufbauBlock: 5,        // je Block so viele Wachen pro Art
    aufbauMaxWarteStd: 12, // so lange höchstens auf die Ausstattung warten, dann trotzdem weiterbauen  // neue Konten: erst jedes Fahrzeug mit Mindestbesatzung fahrbereit machen, dann auffüllen
    status6Zurueck: true,
    wacheAusbauen: false,
    khFachabteilung: true,
    erweiterungenAktivieren: true, // ausgeschaltete Erweiterungen einschalten, sobald die Wache passende Fahrzeuge mit Besatzung hat
    benachrichtigen: true,
    notifyMinCredits: 20000,
    // Coins
    // Verband
    verbandFR: false,
    einKlickAlarm: false,  // Alarm-Knopf in der Einsatzliste schickt direkt das Nötige (Umschalt+Klick öffnet das Fenster wie gewohnt)
    swAnzeige: true,
    swAdmin: false,        // Fenster „Sprechwünsche“ neben dem Bot: offene Verbands-Sprechwünsche prüfen und – wenn der Besitzer offline ist – entlassen       // [Verband]-Sprechwünsche im Funk: Besitzer und Wartezeit anzeigen (für Sprechwunsch-Admins)
    lueckenFueller: true,  // geteilte Einsätze anderer, denen nur noch 1–2 Fahrzeuge fehlen: genau diese schicken (ELW/FüKw erst nach angekündigter Endzeit)
    lueckeMax: 2,          // höchstens so viele fehlende Fahrzeuge, damit es als „Lücke“ gilt
    lehrgangTeilen: true,
    verbandPumpen: true,   // Verbandseinsätzen mit fehlenden Schmutzwasserpumpen freie Anh SwPu schicken (auch wenn noch viel anderes fehlt)  // freie Plätze in eigenen Lehrgängen kostenlos für den Verband freigeben
    verbandMinCredits: 0,
    frMaxKm: 15,
    frTypen: '0,1,6,7,8,9,30,37,88,89,90,32',
    frAlleTypen: true,
    // Sonstiges
    transporte: true,
    gefangeneEntlassen: true,
    belohnungen: true,
    autostart: false,
    eigeneBegriffe: '{}',
    // Ausbau
    creditReserve: 500000,
    ausbau: false,
    fahrzeugkauf: false,
    vorlagen: '{"Feuerwache": {"HLF 20": 2, "DLK 23": 1, "ELW 1": 1}, "Rettungswache": {"RTW": 3, "NEF": 1}, "Polizeiwache": {"FuStW": 4}}',
    engpassKauf: false,
    engpassResetStart: true, // Engpass-Zähler bei jedem (Neu-)Start des Bots zurücksetzen
    engpassSchwelle: 10,
    kaufVorschau: true,     // Engpass-Käufe nur vormerken (Reiter „Käufe“), nichts kaufen
    kaufMaxTag: 300000,     // höchstens so viele Credits pro Tag für Fahrzeugkäufe
    kaufMaxKm: 25,          // Engpass-Käufe/-Ausbauten nur an Wachen höchstens so weit vom Engpass entfernt
    bauAutoBis: 0,          // Ausbaustufen/Erweiterungen bis zu diesem Preis ohne Rückfrage bauen (0 = alles fragen; neue Gebäude fragen immer)
    kaufAutoBis: 0,         // Vorschau: Fahrzeuge bis zu diesem Preis ohne Rückfrage kaufen (0 = alles fragen)
    engpassAusbau: true,      // bei Engpass passende Erweiterung / Stellplatz bauen
    engpassNeubau: false,     // bei Engpass notfalls ein neues Gebäude bauen (z. B. Hubschrauberstation)
    berichtUhr: 7,           // Tagesbericht ab dieser Stunde
    anhaengerKoppeln: true,  // Anhänger ohne Zugfahrzeug automatisch koppeln
    pushHilfe: true,
    tgBefehle: true,         // Telegram: Befehle /status /stop /start /nacht /engpass /kauf
    tgKaufKnoepfe: true,     // Telegram: Kaufvorschläge mit Knöpfen Kaufen/Ablehnen
    pushRuhe: true,          // in der Nachtzeit nur Wichtiges sofort, Rest morgens gesammelt
    pushWarnungen: true,     // Warnung bei Verdienst-Einbruch / vielen wartenden Einsätzen
    pushWarteAb: 60,         // Push (Telegram/Discord), wenn jemand auf eine Anfrage hin schickt       // wenn jemand auf eine Anfrage hin schickt: kurzes „Danke @…“ im Einsatz
    altAufraeumen: true,     // alte Einsätze außerhalb (abgeschaltete Leitstellen) in der Nachtzeit mit weit entfernten Fahrzeugen erledigen
    altAufraeumenKm: 300,
    nachtModus: false,       // nachts: kein Verbandschat, Umzüge alle 2 Std., längere Pausen ohne Einsätze
    nachtVon: 1, nachtBis: 6,
    tempoAnpassen: true,     // ist das Spiel langsam, fragt der Bot seltener an
    swRueckmeldung: true,    // geplante Einsätze: im Einsatz schreiben, dass die eigenen Fahrzeuge erst kurz vorher kommen
    regelWaechter: true,
    regelVerband: true,      // auch die Verbandseinsätze anderer prüfen (gedrosselt): ELW/FüKw vor der angekündigten Endzeit
    wacheWidget: true,       // kleines Fenster „Zu früh“ unten links mit Knöpfen
    schnellAntworten: true,  // Knöpfe für Rückmeldungen im Einsatzfenster
    umziehen: true,          // ungenutzte Fahrzeuge kostenlos an Wachen am Engpass-Schwerpunkt verlegen
    umzugMax: 3,             // höchstens so viele Umzüge alle 6 Std.
    pushDiscord: '',
    pushTelegramToken: '',
    pushTelegramChat: '',
    maxKaeufeProDurchlauf: 5,
    // Realbau
    realbauAktiv: false,
    rbFw: true, rbRw: true, rbPol: true, rbKh: false, rbThw: true, rbRth: true, rbWr: true,
    rbRadius: 500,
    rbReserve: 1000000,
    rbPauseS: 20,
    rbLeitstellen: true,
    rbLsZuordnen: true,
    rbOrder: ['DE-HH','DE-SH','DE-NI','DE-HB','DE-MV','DE-BE','DE-BB','DE-ST','DE-NW','DE-HE','DE-TH','DE-SN','DE-RP','DE-SL','DE-BW','DE-BY'],
    rbSel: [],
  };
  const KEY = 'lssbot_settings_v1';
  // Große Bot-Daten (> 20 KB) liegen im Tampermonkey-Speicher statt im Browser-Speicher der Seite: der ist auf ~5 MB begrenzt und wird vom LSS-Manager fast ganz belegt
  const XS_GM = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
  const XS_MAX = 20000; const XS_MEM = new Map();
  let XS_IDX = new Set(); try { if (XS_GM) XS_IDX = new Set(GM_getValue('lsx_index', []) || []); } catch (e) {}
  const xsSaveIdx = () => { try { GM_setValue('lsx_index', [...XS_IDX]); } catch (e) {} };
  const xsPut = (k, str) => { if (!XS_GM) return false; try { GM_setValue('lsx_' + k, str); XS_MEM.set(k, str); if (!XS_IDX.has(k)) { XS_IDX.add(k); xsSaveIdx(); } try { localStorage.removeItem(k); } catch (e) {} return true; } catch (e) { return false; } };
  const xsDrop = (k) => { if (!XS_IDX.has(k)) return; XS_IDX.delete(k); XS_MEM.delete(k); try { GM_setValue('lsx_' + k, null); } catch (e) {} xsSaveIdx(); };
  const lsGet = (k, d) => { try { let v = XS_MEM.get(k); if (v == null && XS_IDX.has(k)) { try { v = GM_getValue('lsx_' + k, null); } catch (e) {} if (v != null) XS_MEM.set(k, v); } if (v == null) v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  // beim Start: große lssbot_-Einträge aus dem Browser-Speicher umziehen (macht Platz)
  try { if (XS_GM) { const mv = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('lssbot_') && k !== 'lssbot_settings_v1' && (localStorage.getItem(k) || '').length > XS_MAX) mv.push(k); } mv.forEach((k) => xsPut(k, localStorage.getItem(k))); } } catch (e) {}
  // Browser-Speicher ist auf ~5 MB begrenzt (andere Skripte wie der LSS-Manager teilen ihn sich) – wenn voll: Zwischenspeicher/Altlasten räumen und erneut versuchen
  let lsFullWarn = 0;
  function lsFree() {
    let freed = 0;
    try {
      Object.keys(localStorage).filter((k) => /^lssbot_(lssm_|einsaetze$|fahrzeugtypen$)/.test(k)).forEach((k) => { freed += (localStorage.getItem(k) || '').length; localStorage.removeItem(k); }); // lädt der Bot neu
      const fb = JSON.parse(localStorage.getItem('lssbot_failed_buy') || '{}'); const now = Date.now(); const keep = {};
      Object.entries(fb).forEach(([k, t]) => { if (+t > now) keep[k] = t; }); localStorage.setItem('lssbot_failed_buy', JSON.stringify(keep));
      const lu = JSON.parse(localStorage.getItem('lssbot_lastuse') || '{}'); const e = Object.entries(lu);
      if (e.length > 1500) { localStorage.setItem('lssbot_lastuse', JSON.stringify(Object.fromEntries(e.sort((a, b) => (+b[1] || 0) - (+a[1] || 0)).slice(0, 1500)))); }
    } catch (e) {}
    return freed;
  }
  const lsSetRaw = (k, str) => { if (XS_GM && k !== 'lssbot_settings_v1' && (str.length > XS_MAX || XS_IDX.has(k)) && xsPut(k, str)) return true; try { localStorage.setItem(k, str); return true; } catch (e) { if (xsPut(k, str)) return true; lsFree(); try { localStorage.setItem(k, str); return true; } catch (e2) { if (Date.now() - lsFullWarn > 3600e3) { lsFullWarn = Date.now(); setTimeout(() => { try { log('Browser-Speicher voll – ' + k + ' konnte nicht gespeichert werden. Der LSS-Manager belegt evtl. sehr viel (Zwischenspeicher dort leeren).', 'warn'); } catch (x) {} }, 0); } return false; } } };
  const lsSet = (k, v) => { lsSetRaw(k, JSON.stringify(v)); };
  // Automatische Sicherung: alle lssbot_-Daten liegen zusätzlich im Tampermonkey-Speicher (überlebt das Löschen der Website-Daten)
  const BK_GM = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
  const BK_SKIP = /^lssbot_(tablock|gm_|lssm_|einsaetze$|fahrzeugtypen$)/; // Zwischenspeicher nicht mitsichern – lädt der Bot neu
  let BK_RESTORED = 0;
  try {
    if (BK_GM && localStorage.getItem(KEY) == null) {
      const b = GM_getValue('backup_v1', null);
      if (b && b.data && b.data[KEY]) { Object.entries(b.data).forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} }); BK_RESTORED = b.at || 1; }
    }
  } catch (e) {}
  function backupNow() {
    if (!BK_GM) return false;
    try {
      const o = {};
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('lssbot_') && !BK_SKIP.test(k)) o[k] = localStorage.getItem(k); }
      if (!o[KEY]) return false;
      GM_setValue('backup_v1', { at: Date.now(), data: o }); return true;
    } catch (e) { return false; }
  }
  // Profile: setzen beim ersten Start bzw. beim Umschalten ein paar Werte auf einmal
  const PROFILES = {
    gross: { sparBesatzung: false, aufbauModus: false },
    neu: { sparBesatzung: true, aufbauModus: true, fahrzeugkauf: true, kaufVorschau: false, kaufMaxTag: 400000, kaufAutoBis: 50000, bauAutoBis: 100000, ausbildungReserve: 20000, autoZuweisung: true, ausbau: false, rbReserve: 150000, rbKh: false, frMaxKm: 25, rbPersonalWarten: 5, rbRadius: 500 },
  };
  // Feste Werte statt Einstellungen (entfernt): kein automatisches Schreiben im Verbandschat, keine automatischen Coin-Ausgaben,
  // Watchdog/Wächter immer an. Der übrige Code liest diese Werte weiter, sie lassen sich aber nicht mehr verstellen.
  const FIXED = { verbandChatAn: false, chatMinCredits: 1e12, chatMaxProStd: 0, chatAbstandMin: 600, hilfeDanke: false, swErinnerung: false, teilenErinnerung: false, hinweisChat: false, regelNachricht: false, watchdog: true, watchdogMin: 15, waechter: true, neustartStd: 6, notfallReset: false, coinFinish: false, coinMinCredits: 1e12, coinMaxKosten: 0, coinReserve: 1e9, coinMaxProTag: 0, einsaetzeAnfordern: false, rbKlein: false, maxEntfernungTyp: '{}', teilenMitte: '', teilenMaxKm: 0 };
  const STORED = lsGet(KEY, null);
  let S = Object.assign({}, DEFAULTS, STORED || {});
  if (!STORED) Object.assign(S, PROFILES[S.profil] || {}); // erster Start: Profil-Werte
  if (!String(S.spielgebiet || '').trim()) S.spielgebiet = String((STORED && STORED.teilenLaender) || (S.rbSel || []).join(',') || ''); // alte Einstellungen übernehmen
  const gebiet = () => String(S.spielgebiet || '').split(/[,;\s]+/).map((x) => x.trim().toUpperCase()).filter(Boolean);
  function applyFixed() { Object.assign(S, FIXED); S.teilenLaender = gebiet().join(','); S.nurRealbauLaender = gebiet().length > 0; }
  applyFixed();
  const save = () => { applyFixed(); lsSet(KEY, S); };
  function applyProfile(name) {
    const pr = PROFILES[name]; if (!pr) return [];
    const ch = Object.keys(pr).filter((k) => JSON.stringify(S[k]) !== JSON.stringify(pr[k]));
    Object.assign(S, pr); S.profil = name; save();
    return ch;
  }
  const ids = (txt) => String(txt || '').split(/[,;\s]+/).filter(Boolean).map(Number);
  const json = (txt, d) => { try { return JSON.parse(txt || ''); } catch (e) { return d; } };
  const fmt = (n) => Math.round(n).toLocaleString('de-DE');

  // ================================================================== GM-Speicher & Netzwerk (Tampermonkey)
  const hasGM = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
  const gmGet = (k, d) => { try { return hasGM ? GM_getValue(k, d) : lsGet('lssbot_gm_' + k, d); } catch (e) { return d; } };
  const gmSet = (k, v) => { try { hasGM ? GM_setValue(k, v) : lsSet('lssbot_gm_' + k, v); } catch (e) {} };
  const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
  function gmPost(url, data) {
    return new Promise((res, rej) => GM_xmlhttpRequest({
      method: 'POST', url, data, timeout: 180000,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', Accept: 'application/json, text/plain, */*' },
      onload: (r) => { if (r.status !== 200) return rej(new Error('HTTP ' + r.status)); try { res(JSON.parse(r.responseText)); } catch (e) { rej(new Error('ungültige Antwort')); } },
      onerror: () => rej(new Error('nicht erreichbar')), ontimeout: () => rej(new Error('Zeitüberschreitung')),
    }));
  }
  async function pagePost(url, data) {
    // Zeitgrenze: ohne sie kann eine hängende Kartenabfrage den Realbau unbemerkt anhalten
    const ac = new AbortController(); const to = setTimeout(() => ac.abort(), 120e3);
    try {
      const r = await fetch(url, { method: 'POST', body: data, signal: ac.signal, headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) { if (e && e.name === 'AbortError') throw new Error('Zeitüberschreitung'); throw e; } finally { clearTimeout(to); }
  }
  async function overpass(query) {
    const data = 'data=' + encodeURIComponent(query);
    const errors = [];
    for (const url of OVERPASS) {
      const host = url.split('/')[2];
      try { return await pagePost(url, data); } catch (e) { errors.push(host + ' (Seite): ' + e.message); }
      if (typeof GM_xmlhttpRequest === 'function') {
        try { return await gmPost(url, data); } catch (e) { errors.push(host + ' (Tampermonkey): ' + e.message); }
      }
      await sleep(1500);
    }
    throw new Error(errors.join('; '));
  }

  // ================================================================== Log
  const logLines = [];
  function log(msg, cls) {
    msg = String(msg).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    const t = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    logLines.push({ t, msg, cls });
    if (logLines.length > 400) logLines.shift();
    console.log('[LSS-Survivor] ' + msg);
    if (ui.log) {
      ui.log.appendChild(logRow({ t, msg, cls }));
      while (ui.log.childNodes.length > 400) ui.log.removeChild(ui.log.firstChild);
      ui.log.scrollTop = ui.log.scrollHeight;
    }
    if (ui.last) ui.last.textContent = msg;
  }

  // ================================================================== HTTP
  let last = 0;
  // Timer über einen Web Worker: wird in Hintergrund-Tabs kaum gedrosselt
  let tWorker = null, tId = 0; const tWait = new Map();
  try {
    tWorker = new Worker(URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(e.data.id),e.data.ms)'], { type: 'text/javascript' })));
    tWorker.onmessage = (e) => { const f = tWait.get(e.data); if (f) { tWait.delete(e.data); f(); } };
  } catch (e) { tWorker = null; }
  const sleep = (ms) => new Promise((r) => { if (!tWorker) return setTimeout(r, ms); const id = ++tId; tWait.set(id, r); tWorker.postMessage({ id, ms }); });
  // Ladezeit des Spiels (gleitender Mittelwert): ist LSS langsam, fragt der Bot seltener an
  let latEma = 0;
  const latNote = (t0) => { const ms = Date.now() - t0; latEma = latEma ? latEma * 0.9 + ms * 0.1 : ms; };
  const slowFactor = () => (latEma > 2000 ? 4 : latEma > 1200 ? 2.5 : latEma > 700 ? 1.6 : 1);
  async function throttle() { const pause = (+S.anfragePauseMs || 0) * (S.tempoAnpassen === false ? 1 : slowFactor()); const d = Date.now() - last; if (d < pause) await sleep(pause - d); last = Date.now(); }
  // Ausgeloggt erkennen: das Spiel leitet dann auf die Anmeldeseite um
  let LOGGED_OUT = false, LOGOUT_PUSH = 0;
  function loginCheck(r) {
    const out = r.status === 401 || /\/users\/sign_in/.test(r.url || '');
    if (out && !LOGGED_OUT) {
      LOGGED_OUT = true;
      setTimeout(() => { try {
        log('Spielsitzung abgelaufen – bitte neu einloggen', 'err');
        if (Date.now() - LOGOUT_PUSH > 2 * 3600e3) { LOGOUT_PUSH = Date.now(); push('🛑 Ausgeloggt', 'Die Spielsitzung ist abgelaufen – der Bot kann nichts mehr tun. Bitte auf leitstellenspiel.de neu einloggen und die Seite neu laden.', true); }
      } catch (e) {} }, 0);
    } else if (!out && r.ok && LOGGED_OUT) { LOGGED_OUT = false; setTimeout(() => { try { log('Wieder eingeloggt', 'ok'); } catch (e) {} }, 0); }
  }
  async function getText(path, prio) { if (!prio) await throttle(); const t0 = Date.now(); const r = await fetch(path, { credentials: 'include' }); loginCheck(r); const tx = await r.text(); latNote(t0); return tx; }
  async function getJSON(path, xhr) {
    await throttle();
    const t0 = Date.now();
    const r = await fetch(path, { credentials: 'include', headers: xhr ? { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' } : {} });
    loginCheck(r);
    if (!r.ok) throw new Error(path + ' HTTP ' + r.status);
    const j = await r.json(); latNote(t0);
    if (/^\/api\/vehicles(\?|$)/.test(path) && Array.isArray(j)) { await loadEquip(); applyEquip(j); } // Rollcontainer: ausgerüstete Fahrzeuge zählen als Spezialfahrzeug
    return j;
  }
  // ================================================================== Rollcontainer-Module (Ausrüstung): GW-L1/GW-L2/MTF-L/LF-L/AB-L mit Modul = Spezialfahrzeug
  // Jedes ausgerüstete Fahrzeug bekommt einen eigenen Zusatz-Typ (ab 90001), z. B. „GW-L2 + Drohne“. Der Zusatz-Typ zählt für alle Anforderungen des Grundtyps UND der Module.
  const EQ_KEYS = {
    breathing_protection: ['mobile_air_vehicles'], oil: ['gwoil', 'oneof_fire_engine_or_rescue_or_oil_equipment'], hight_rescue: ['height_rescue_units'], height_rescue: ['height_rescue_units'],
    decon: ['hazmat_dekon'], drone: ['drone'], hose_water: ['water_tankers'], hose: ['water_tankers'], hose_small: ['water_tankers'], hose_water_small: ['water_tankers'],
    heavy_rescue: ['heavy_rescue_vehicles', 'oneof_fire_engine_or_rescue', 'oneof_fire_engine_or_rescue_or_oil_equipment'], rescue: ['heavy_rescue_vehicles', 'oneof_fire_engine_or_rescue', 'oneof_fire_engine_or_rescue_or_oil_equipment'],
    hazmat: ['hazmat_vehicles'], diver: ['diver_units'], railway_fire: ['railway_fire'], animal_rescue: ['animal_rescue'], wildfire: ['wildfire_equipment'],
    // storm (Pumpe), foam/foam_large (Sonderlöschmittel): Mengen unbekannt – noch nicht angerechnet
  };
  let EQ = { at: 0, byVeh: new Map(), n: 0 }; const EQ_PSEUDO = new Map(), EQ_DEFS = new Map(); let eqNext = 90001;
  async function loadEquip(force) {
    if (!force && Date.now() - EQ.at < 300000) return;
    EQ.at = Date.now(); // auch bei Fehler nicht jede Sekunde neu versuchen
    try {
      const r = await fetch('/api/equipments', { credentials: 'include' }); if (!r.ok) return;
      const list = await r.json(); const m = new Map();
      (Array.isArray(list) ? list : []).forEach((e) => { const vid = e.assigned_vehicle_id || e.vehicle_id; if (!vid || e.bound_to_mission) return; if (!m.has(vid)) m.set(vid, []); m.get(vid).push(e); });
      EQ = { at: Date.now(), byVeh: m, n: (Array.isArray(list) ? list.length : 0) };
    } catch (e) {}
  }
  function pseudoType(base, mods) {
    const sig = base + ':' + mods.map((e) => e.equipment_type).sort().join('+');
    if (EQ_PSEUDO.has(sig)) return EQ_PSEUDO.get(sig);
    const id = eqNext++; EQ_PSEUDO.set(sig, id);
    const bt = GD.vehicleTypes[String(base)] || {}; const minP = Math.max(+bt.minPersonnel || 0, ...mods.map((e) => +e.min_personal || 0));
    const def = Object.assign({}, bt, { caption: (bt.caption || ('Typ ' + base)) + ' + ' + mods.map((e) => String(e.caption || e.equipment_type).replace(/^RC-Modul:\s*/, '')).join(' + '), minPersonnel: minP, staff: Object.assign({}, bt.staff || {}, { min: Math.max(+((bt.staff || {}).min) || 0, minP) }), _eqBase: base });
    EQ_DEFS.set(id, def); GD.vehicleTypes[String(id)] = def;
    const keys = new Set(); mods.forEach((e) => (EQ_KEYS[e.equipment_type] || []).forEach((k) => keys.add(k)));
    Object.keys(REQ).forEach((k) => { if ((REQ[k] || []).map(Number).includes(+base)) keys.add(k); });
    keys.forEach((k) => { if (!REQ[k]) REQ[k] = []; if (!REQ[k].includes(id)) REQ[k].push(id); });
    log(`Ausrüstung: ${def.caption} zählt als ${[...keys].map(keyLabel).join(', ')}`, 'info');
    return id;
  }
  function applyEquip(list) {
    if (!EQ.byVeh.size) return list;
    list.forEach((v) => {
      const mods = (EQ.byVeh.get(v.id) || []).filter((e) => EQ_KEYS[e.equipment_type]); if (!mods.length) return;
      const base = v._eqBase || v.vehicle_type; v._eqBase = base; v.vehicle_type = pseudoType(base, mods);
    });
    return list;
  }
  const isPseudo = (t) => +t >= 90000;
  const csrf = () => (document.querySelector('meta[name="csrf-token"]') || {}).content;
  async function post(path, pairs) {
    if (S.testmodus) return true;
    await throttle();
    const body = new URLSearchParams();
    pairs.forEach(([k, v]) => body.append(k, v));
    const r = await fetch(path, { method: 'POST', credentials: 'include', body, headers: { 'X-CSRF-Token': csrf() || '' }, redirect: 'manual' });
    return r.type === 'opaqueredirect' || r.ok;
  }
  async function act(path, prio) {
    if (S.testmodus) return true;
    if (!prio) await throttle();
    const r = await fetch(path, { credentials: 'include', redirect: 'manual' });
    return r.type === 'opaqueredirect' || r.ok;
  }
  const P = (html) => new DOMParser().parseFromString(html, 'text/html');

  // ================================================================== Spieldaten
  const GD = { missionTypes: {}, vehicleTypes: {}, buildingTypes: {}, captions: Object.assign({}, CAPTIONS), unknown: new Set(), userId: null };
  function cacheGet(k, maxH) { const o = lsGet(k, null); return o && Date.now() - o.t < maxH * 3600e3 ? o.d : null; }
  function cacheSet(k, d) { lsSet(k, { t: Date.now(), d }); }
  async function lssm(kind) {
    let d = cacheGet('lssbot_lssm_' + kind, 24);
    if (!d) {
      try { d = await (await fetch('https://api.lss-manager.de/de_DE/' + kind)).json(); cacheSet('lssbot_lssm_' + kind, d); }
      catch (e) { log(`LSSM-Daten (${kind}) nicht erreichbar – nutze Standardwerte`, 'warn'); d = {}; }
    }
    return d;
  }
  async function refreshData() {
    let mt = cacheGet('lssbot_einsaetze', 12);
    if (!mt) { mt = await getJSON('/einsaetze.json'); cacheSet('lssbot_einsaetze', mt); }
    GD.missionTypes = {};
    mt.forEach((m) => { GD.missionTypes[String(m.id)] = m; });
    GD.vehicleTypes = await lssm('vehicles'); EQ_DEFS.forEach((d, id) => { GD.vehicleTypes[String(id)] = d; }); // Zusatz-Typen für ausgerüstete Fahrzeuge behalten
    // Neue Fahrzeuge, die die LSSM-Daten noch nicht kennen (Stand 08.12.2026)
    if (!GD.vehicleTypes['193']) GD.vehicleTypes['193'] = { caption: 'ITH', credits: 400000, coins: 40, minPersonnel: 3, maxPersonnel: 4, possibleBuildings: [5], staff: { min: 3, max: 4, training: { Rettungsdienst: { notarzt: { min: 1 }, intensive_care: { min: 2 } } } } };
    GD.buildingTypes = await lssm('buildings');
    GD.captions = Object.assign({}, CAPTIONS);
    Object.entries(json(S.eigeneBegriffe, {})).forEach(([k, v]) => { GD.captions[k.toLowerCase()] = v; });
    const c = await getJSON('/api/credits');
    GD.userId = c.user_id; GD.userName = c.user_name;
    log(`Spieldaten geladen: ${mt.length} Einsatztypen, ${Object.keys(GD.vehicleTypes).length} Fahrzeugtypen – ${c.user_name}`);
  }
  const vehForKey = (k) => PATIENT_VEH[k] || REQ[k] || [];
  const water = (t) => { const v = GD.vehicleTypes[String(t)]; return v ? (v.waterTank || v.wtank || 0) : (DEFAULT_WATER[String(t)] || 0); };
  const foam = (t) => { const v = GD.vehicleTypes[String(t)]; return v ? (v.foamTank || v.ftank || 0) : 0; };
  const pumpCap = (t) => { const v = GD.vehicleTypes[String(t)]; return v ? (+v.pumpCapacity || +v.pumpcap || 0) : 0; };
  const pumpWater = (t) => { const v = GD.vehicleTypes[String(t)]; return v && v.pumpType && v.pumpType !== 'fire'; };
  const tname = (t) => (GD.vehicleTypes[String(t)] || {}).caption || ('Typ ' + t);
  const keyLabel = (k) => KEY_LABELS[k] || k;
  function typeIdsByName(name) {
    const n = String(name).trim().toLowerCase();
    if (/^\d+$/.test(n)) return [+n];
    return Object.entries(GD.vehicleTypes).filter(([, v]) => (v.caption || '').toLowerCase() === n).map(([id]) => +id);
  }
  function buildingTypeIds(name) {
    const n = String(name).trim().toLowerCase();
    if (/^\d+$/.test(n)) return [+n];
    return Object.entries(GD.buildingTypes).filter(([, b]) => (b.caption || '').toLowerCase() === n).map(([id]) => +id);
  }
  function captionToKey(cap) {
    const c = cap.trim().toLowerCase().replace(/\.$/, '');
    if (GD.captions[c]) return GD.captions[c];
    const base = c.split(' (')[0].trim();
    if (GD.captions[base]) return GD.captions[base];
    const keys = Object.keys(GD.captions).sort((a, b) => b.length - a.length);
    for (const k of keys) if (k.length > 3 && c.includes(k)) return GD.captions[k];
    if (!GD.unknown.has(c)) { GD.unknown.add(c); log(`Unbekannte Anforderung: „${cap}“ – unter Einstellungen → Eigene Begriffe ergänzen`, 'warn'); }
    return null;
  }

  // ================================================================== Statistik & Engpässe
  const today = () => new Date().toLocaleDateString('sv-SE');
  const REPORT = lsGet('lssbot_report', {});
  // Sitzung: vom Drücken auf „Starten“ bis „Stoppen“ – Neuladen (Autostart/Watchdog) setzt sie fort
  if (S.teilenNachMin === 20 && !lsGet('lssbot_mig197', 0)) { S.teilenNachMin = 0; lsSet('lssbot_mig197', 1); try { save(); } catch (e) {} }
  if (S.teilenMaxKm === 30 && !lsGet('lssbot_mig207', 0)) { S.teilenMaxKm = 0; lsSet('lssbot_mig207', 1); try { save(); } catch (e) {} }
  if (!lsGet('lssbot_mig208', 0)) { try { const sh = lsGet('lssbot_shared', {}); Object.keys(sh).forEach((k) => { if (sh[k] === -1) delete sh[k]; }); lsSet('lssbot_shared', sh); localStorage.removeItem('lssbot_bstate'); } catch (e) {} lsSet('lssbot_mig208', 1); } // Bundesland neu bestimmen (PLZ-Fix)
  let SESSION = lsGet('lssbot_session', null);
  function newSession() { SESSION = { start: Date.now(), creditsStart: null, creditsEnde: null }; lsSet('lssbot_session', SESSION); }
  function rep(key, n = 1) {
    if (SESSION) { SESSION[key] = (SESSION[key] || 0) + n; lsSet('lssbot_session', SESSION); }
    const d = today(); const r = (REPORT[d] = REPORT[d] || { alarme: 0, fahrzeuge: 0, fr: 0, coins: 0, fertigCoins: 0, kaeufe: 0, kaufCredits: 0, bauten: 0, ausbildungen: 0, zuweisungen: 0, transporte: 0, creditsStart: null, creditsEnde: null });
    r[key] = (r[key] || 0) + n;
    Object.keys(REPORT).sort().slice(0, -14).forEach((k) => delete REPORT[k]);
    lsSet('lssbot_report', REPORT); renderReport();
  }
  function repCredits(total) {
    const d = today(); const r = (REPORT[d] = REPORT[d] || { alarme: 0, fahrzeuge: 0, fr: 0, coins: 0, fertigCoins: 0, kaeufe: 0, kaufCredits: 0, bauten: 0, ausbildungen: 0, zuweisungen: 0, transporte: 0, creditsStart: null, creditsEnde: null });
    if (r.creditsStart == null) r.creditsStart = total;
    r.creditsEnde = total; lsSet('lssbot_report', REPORT);
    if (SESSION) { if (SESSION.creditsStart == null) SESSION.creditsStart = total; SESSION.creditsEnde = total; lsSet('lssbot_session', SESSION); }
  }
  const STAT = lsGet('lssbot_stats', { samples: [], alarms: 0, vehicles: 0, fr: 0, skipped: 0, bought: 0, since: Date.now() });
  const ENG = lsGet('lssbot_engpass', {});
  // Krankenhaus-Protokoll: jede Patienten-Einlieferung (letzte 400) – für die Kliniken-Auswertung
  const KHLOG = lsGet('lssbot_khlog', []);
  const khRec = (r) => { KHLOG.push(r); if (KHLOG.length > 400) KHLOG.splice(0, KHLOG.length - 400); lsSet('lssbot_khlog', KHLOG); };
  const ENGC = lsGet('lssbot_engpass_cr', {});   // entgangene Credits je Engpass
  const ENGPOS = lsGet('lssbot_engpass_pos', {}); // Schwerpunkt der Einsätze, bei denen es fehlte
  const saveStats = () => lsSet('lssbot_stats', STAT);
  // Heatmap: einzelne Einsatzorte je Engpass (die letzten 80), damit gekauft wird, wo sich die Einsätze häufen – nicht im Durchschnitt zwischen zwei Gegenden
  const ENGPTS = lsGet('lssbot_engpass_pts', {}); // key -> [[lat, lon, credits, t], …]
  const saveEng = () => { lsSet('lssbot_engpass', ENG); lsSet('lssbot_engpass_cr', ENGC); lsSet('lssbot_engpass_pos', ENGPOS); lsSet('lssbot_engpass_pts', ENGPTS); };
  const engReset = (k) => { ENG[k] = 0; ENGC[k] = 0; delete ENGPOS[k]; delete ENGPTS[k]; };
  // ENGB: wie viele eigene Fahrzeuge gerade an laufenden Einsätzen festhängen, weil genau das fehlt (jede Runde neu gezählt)
  const ENGB = {};
  const ENGB_CR = 1500; // so viel ist ein festhängendes Fahrzeug beim Priorisieren wert (Credits)
  const engValue = (k) => ((ENGC[k] || 0) || (ENG[k] || 0)) + (ENGB[k] || 0) * ENGB_CR; // Credits (sonst Anzahl) + festhängende Fahrzeuge
  // Fahrzeuge unter Mindestbesatzung (warten auf Personal/Ausbildung): deren Engpass nicht mit noch einem Kauf „lösen“,
  // und sobald so ein Fahrzeug besetzt ist, den Engpass-Zähler automatisch zurücksetzen
  let DEAD = lsGet('lssbot_dead', {}); // vehicleId -> vehicle_type
  const specKey = (k, vt) => { const vs = vehForKey(k).map(String); return vs.length > 0 && vs.length <= 3 && (vt == null || vs.includes(String(vt))); };
  const waitStaffKey = (k) => { if (!specKey(k)) return false; const vs = vehForKey(k).map(String); return Object.values(DEAD).some((t) => vs.includes(String(t))); };
  let lastSample = 0, liveBalance = null, liveCoins = null;
  function setBalance(n) { liveBalance = +n; if (ui.bal && !isNaN(liveBalance)) ui.bal.textContent = fmt(liveBalance); }
  async function sampleCredits() {
    const c = await getJSON('/api/credits');
    setBalance(c.credits_user_current);
    liveCoins = +c.coins_user_current;
    if (c.user_level_title) rankInfo = { t: Date.now(), title: c.user_level_title };
    repCredits(c.credits_user_total); renderReport();
    try { renderStatus2(); } catch (e) {}
    if (Date.now() - lastSample < 60e3) return;
    lastSample = Date.now();
    STAT.samples.push([Date.now(), c.credits_user_current, c.credits_user_total]);
    const cut = Date.now() - 24 * 3600e3;
    STAT.samples = STAT.samples.filter((s) => s[0] >= cut);
    saveStats();
    renderStats();
  }
  function creditsPerHour() {
    const s = STAT.samples; if (s.length < 2) return null;
    const cut = Date.now() - 3600e3;
    const win = s.filter((x) => x[0] >= cut);
    const a = (win.length >= 2 ? win : s.slice(-2))[0], b = s[s.length - 1];
    const h = (b[0] - a[0]) / 3600e3; if (h <= 0) return null;
    return (b[2] - a[2]) / h;
  }

  // ================================================================== Parser
  function parseVehicles(d, extra) {
    const out = [], seen = new Set();
    d.querySelectorAll('input.vehicle_checkbox').forEach((cb) => {
      const id = +cb.value; if (!id || seen.has(id)) return; seen.add(id);
      { // Anhänger ohne freies Zugfahrzeug: das Spiel schreibt den Hinweis IMMER in die Seite, nur unsichtbar (display: none) – nur ein sichtbarer Hinweis zählt
        const tr = cb.closest('tr'); const msg = tr && tr.querySelector('[class*="vehicle_not_tractive_message"]');
        const visible = msg ? !/display\s*:\s*none/i.test(msg.getAttribute('style') || '') && !msg.hidden : /Trägerfahrzeug nicht verfügbar/i.test((tr || {}).textContent || '');
        if (visible) return;
      }
      out.push({
        id, type: +cb.getAttribute('vehicle_type_id'), dist: parseFloat(cb.getAttribute('data-distance')) || 9999,
        tractive: +(cb.getAttribute('tractive_vehicle_id') || 0), tractiveRandom: cb.getAttribute('tractive_random') === '1',
        possibleTractive: (cb.getAttribute('possible_tractive') || '').match(/\d+/g)?.map(Number) || [], extra: !!extra, building: parseInt(cb.getAttribute('building_id') || '0', 10) || 0, tractiveAnyBuilding: cb.getAttribute('tractive_building_random') === '1',
      });
    });
    return out.sort((a, b) => a.dist - b.dist);
  }
  // „Fahrzeuganzeige begrenzt – mehr laden“: weiter entfernte Fahrzeuge nachladen
  const extraLoaded = new Map();
  async function loadMoreVehicles(missionId, page) {
    const sig = extraLoaded.get(missionId);
    if (sig && Date.now() - sig < 120000) return false;
    extraLoaded.set(missionId, Date.now());
    const d = P(await getText(`/missions/${missionId}/missing_vehicles`));
    const have = new Set(page.vehicles.map((v) => v.id));
    const lim = farMid === missionId ? (+S.altAufraeumenKm || 300) : S.nachladenMaxKm;
    const more = parseVehicles(d, true).filter((v) => !have.has(v.id) && (lim <= 0 || v.dist <= lim));
    if (!more.length) return false;
    page.vehicles = page.vehicles.concat(more).sort((a, b) => a.dist - b.dist);
    return true;
  }
  function parseMissionPage(html) {
    const d = P(html);
    const page = { fields: [], modes: {}, vehicles: [], missing: '', patientMissing: [], release: false };
    const form = [...d.querySelectorAll('form')].find((f) => (f.getAttribute('action') || '').endsWith('/alarm'));
    if (!form) return page;
    form.querySelectorAll('input,button').forEach((i) => {
      const n = i.getAttribute('name'); if (!n || n === 'vehicle_ids[]' || n.startsWith('vehicle_mode[')) return;
      const t = (i.getAttribute('type') || '').toLowerCase();
      if (t === 'hidden') page.fields.push([n, i.value]);
      else if (t === 'submit' && n === 'commit') page.fields.push([n, i.value || 'Alarmieren']);
    });
    form.querySelectorAll('input[name^="vehicle_mode["]').forEach((i) => {
      const m = i.name.match(/vehicle_mode\[(\d+)\]/); if (!m) return;
      if (i.type === 'hidden' || (i.type === 'radio' && i.hasAttribute('checked'))) page.modes[m[1]] = i.value;
    });
    page.vehicles = parseVehicles(d);
    // Fahrzeuge auf Anfahrt (alle Spieler, auch Verband) – die fehlen im Text des Spiels noch, kommen aber
    page.driving = [];
    const drv = d.getElementById('mission_vehicle_driving');
    if (drv) drv.querySelectorAll('tbody tr').forEach((tr) => { const vt = tr.querySelector('[vehicle_type_id]'); const a = tr.querySelector('a[href*="/vehicles/"]'); if (vt) page.driving.push({ id: a ? +((a.getAttribute('href').match(/vehicles\/(\d+)/) || [])[1]) : 0, type: +vt.getAttribute('vehicle_type_id') }); });
    const mt = d.getElementById('missing_text');
    if (mt) {
      const divs = [...mt.children].filter((c) => c.tagName === 'DIV');
      page.missing = (divs.length ? divs : [mt]).map((x) => x.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | ');
    }
    // Patienten-Meldungen („Wir benötigen: LNA, OrgL“ / „Wir benötigen: NEF“) – eine pro Patient
    d.querySelectorAll('.alert').forEach((a) => {
      if (a.closest('#missing_text')) return;
      const t = a.textContent.replace(/\s+/g, ' ').trim();
      const m = t.match(/Wir benötigen:\s*(.+)$/i);
      if (m) page.patientMissing.push(m[1]);
    });
    page.release = html.includes('gefangene/entlassen') && html.includes('Wirklich alle entlassen');
    const fc = d.querySelector('a[href*="/finishCoins"]');
    if (fc) {
      const txt = (fc.getAttribute('title') || '') + ' ' + (fc.getAttribute('data-confirm') || '') + ' ' + fc.textContent;
      const m = txt.match(/(\d+)\s*Coins?/i);
      page.finishCoins = { href: fc.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), cost: m ? +m[1] : null };
    }
    return page;
  }
  function splitMissing(text) {
    const items = [], sp = { wasser: 0, schaum: 0, personal: 0, thw: 0, gefangene: 0, pumpe: 0 };
    if (!text) return { items, sp };
    const AMOUNT = /(?<![\w-])(\d[\d.]*)\s*(?:l\.?\s*)?(Wasser|Sonderlöschmittel|Schaum)(?![A-Za-zÄÖÜäöüß])/g; // nicht „GW-L2 Wasser“ (Fahrzeugname), nicht „3 Wasserwerfer“
    for (let section of text.replace(/\s+/g, ' ').split('|')) {
      section = section.trim(); if (!section) continue;
      if (/Gefangene sollen abtransportiert/i.test(section)) { sp.gefangene = 1; continue; } // Gefangene vor Ort, Transportplatz fehlt
      const ci = section.indexOf(':');
      const label = ci >= 0 ? section.slice(0, ci).toLowerCase() : '';
      let body = ci >= 0 ? section.slice(ci + 1) : section;
      for (const m of section.matchAll(AMOUNT)) {
        const v = parseInt(m[1].replace(/\./g, ''), 10);
        if (m[2] === 'Wasser') sp.wasser = Math.max(sp.wasser, v); else sp.schaum = Math.max(sp.schaum, v);
      }
      const pm = section.match(/(\d+)\s*x?\s+Feuerwehr(?:leute|mann|frau)/); if (pm) sp.personal = Math.max(sp.personal, +pm[1]);
      const pp = section.match(/(\d[\d.]*)\s*l\/min\s*Pumpenleistung/i); if (pp) { sp.pumpe = Math.max(sp.pumpe, parseInt(pp[1].replace(/\./g, ''), 10)); continue; } // Pumpenleistung (Hochwasser)
      // „Uns fehlt: 1 Feuerlöschpumpe (z. B. LF)“ – zählt als Löschfahrzeug
      const fp = section.match(/(\d+)\s*x?\s*Feuerlöschpumpen?/i); if (fp) items.push([+fp[1], 'Löschfahrzeuge']);
      if (label.includes('fehlt') && !label.includes('fahrzeug') && !label.includes('personal')) continue;
      body = body.split(/(?:\.\s+|\s)(?:Wir benötigen|Benötigtes Wasser)/)[0].trim().replace(/\.$/, '');
      body.split(/,\s*/).forEach((ch) => {
        ch = ch.trim().replace(/\.$/, ''); if (!ch || /(?<![\w-])(\d[\d.]*)\s*(?:l\.?\s*)?(Wasser|Sonderlöschmittel|Schaum)(?![A-Za-zÄÖÜäöüß])/.test(ch)) return;
        const m = ch.match(/^(\d+)\s*x?\s+(.+)$/);
        const n = m ? +m[1] : 1, name = m ? m[2].trim() : ch;
        if (/Feuerwehr(leute|mann|frau)/.test(name)) { sp.personal = Math.max(sp.personal, n); return; }
        if (/THW-Einsatzkr/i.test(name)) { sp.thw = Math.max(sp.thw, n); return; }
        if (label.includes('personal')) { // Personal: Betreuungs-/Verpflegungshelfer sind Köpfe, nicht Fahrzeuge
          if (/Betreuungshelfer/i.test(name)) { items.push([Math.ceil(n / 9), name]); return; } // Bt-Kombi bringt 9
          if (/Verpflegungshelfer/i.test(name)) { items.push([Math.ceil(n / 6), name]); return; } // MTW-Verpflegung bringt 6
          if (/Polizist/i.test(name)) { items.push([Math.ceil(n / 2), 'Funkstreifenwagen']); return; } // FuStW bringt 2
          if (/Einsatzleiter Bergrettung/i.test(name)) { items.push([n, 'ELW Bergrettung']); return; }
          if (/^Bergrett(ung|er)/i.test(name)) { items.push([Math.ceil(n / 6), 'GW-Bergrettung']); return; } // GW-Bergrettung bringt 6
          // sonst: „12 GW-Wasserrettung“, „1 Person mit GW-Gefahrgut-Ausbildung“ = Köpfe mit dieser Ausbildung → in Fahrzeuge umrechnen
          const pa = name.match(/^Person(?:en)? mit (.+?)(?:-Ausbildung|-Lehrgang|\s+Ausbildung)?$/i);
          items.push([n, pa ? pa[1].trim() : name, 'heads']); return;
        }
        items.push([n, name]);
      });
    }
    return { items, sp };
  }

  // ================================================================== Bedarf & Auswahl
  function dec(needs, type) { for (const k of Object.keys(needs)) if (needs[k] > 0 && vehForKey(k).includes(type)) needs[k]--; }
  const add = (needs, k, n) => { needs[k] = (needs[k] || 0) + n; };

  // Wie viele Leute mit der nötigen Ausbildung bringt ein Fahrzeug dieses Typs mit? (größte Besatzung der passenden Typen)
  const headCapCache = {};
  function headCap(k) {
    if (headCapCache[k]) return headCapCache[k];
    let c = 1; vehForKey(k).forEach((t) => { const st = (GD.vehicleTypes[String(t)] || {}).staff || {}; c = Math.max(c, +st.max || +st.min || 1); });
    return (headCapCache[k] = c);
  }
  function computeNeeds(m, page, involved) {
    const mt = GD.missionTypes[String(m.mtid)];
    const needs = {}; let w = 0, f = 0, pu = 0;
    const drvIds = new Set((page.driving || []).map((x) => x.id));
    const onWay = (page.driving || []).map((x) => x.type).concat(involved.filter((x) => x.fms === 3 && !drvIds.has(x.id)).map((x) => x.type)); // eigene + Verband auf Anfahrt
    const all = involved.map((x) => x.type);
    if (page.missing) {
      const { items, sp } = splitMissing(page.missing);
      items.forEach(([n, cap, heads]) => { const k = captionToKey(cap); if (!k) return; add(needs, k, heads ? Math.ceil(n / headCap(k)) : n); });
      onWay.forEach((t) => dec(needs, t));
      w = sp.wasser - onWay.reduce((s, t) => s + water(t), 0);
      f = sp.schaum - onWay.reduce((s, t) => s + foam(t), 0);
      pu = sp.pumpe - onWay.reduce((s, t) => s + pumpCap(t), 0);
      if (sp.gefangene) { const pol = all.filter((t) => REQ.police_cars.includes(t) || t === 52).length; /* auch die schon vor Ort zählen */ const n = Math.max(1, Math.min(5, Math.ceil((+m.prisoners_count || 1) / 2))); needs.police_cars = Math.max(needs.police_cars || 0, n - pol); }
      if (sp.thw) { const have = onWay.filter((t) => REQ.thw_personnel.includes(t)).length; needs.thw_personnel = Math.max(0, Math.ceil(sp.thw / 6) - have); }
      if (sp.personal) { const fw = onWay.filter((t) => REQ.firetrucks.includes(t)).length; needs.firetrucks = Math.max(needs.firetrucks || 0, Math.ceil(sp.personal / 6) - fw); } // auch wenn zusätzlich LF gefordert sind
    } else if (mt) {
      const req = mt.requirements || {}, ch = mt.chances || {}, ad = mt.additional || {};
      for (const [k, v] of Object.entries(req)) { if (SPECIAL.has(k) || typeof v !== 'number') continue; if (k in ch && (+ch[k] || 0) < S.optionaleAb) continue; add(needs, k, v); }
      all.forEach((t) => dec(needs, t));
      w = (+req.water_needed || 0) - all.reduce((s, t) => s + water(t), 0);
      f = (+req.foam_needed || 0) - all.reduce((s, t) => s + foam(t), 0);
      const pat = +m.patients_count || 0;
      if (pat) {
        const kt = String(m.mtid) === '147';
        const ktwOk = !!ad.allow_ktw_instead_of_rtw || kt;
        const have = all.filter((t) => [28, 73, 74].concat(ktwOk ? [38, 58] : []).includes(t)).length;
        const key = kt ? 'ktw' : 'ambulances';
        needs[key] = Math.max(needs[key] || 0, pat - have);
        if ((+ch.nef || 0) >= S.nefAb) needs.nef = Math.max(needs.nef || 0, pat - all.filter((t) => vehForKey('nef').includes(t)).length);
        if ((+ch.helicopter || 0) >= S.rthAb) needs.rth = Math.max(needs.rth || 0, 1 - all.filter((t) => [31, 157, 193].includes(t)).length);
      }
    } else if (!involved.length) { needs.ambulances = Math.max(1, +m.patients_count || 0); }
    const pcount = {};
    page.patientMissing.forEach((txt) => {
      const body = txt.includes(':') ? txt.split(':').slice(1).join(':') : txt;
      new Set(body.split(/,|\bund\b/).map((p) => p.trim() && captionToKey(p)).filter(Boolean)).forEach((k) => { pcount[k] = (pcount[k] || 0) + 1; });
    });
    Object.entries(pcount).forEach(([k, n]) => {
      const want = k === 'lna' || k === 'orgl' ? 1 : n; // ein LNA/OrgL reicht für den ganzen Einsatz
      const have = onWay.filter((t) => vehForKey(k).includes(t)).length;
      needs[k] = Math.max(needs[k] || 0, want - have);
    });
    Object.keys(needs).forEach((k) => { if (needs[k] <= 0) delete needs[k]; });
    // Einsätze ohne Fahrzeuganforderung (z. B. „Baum auf Radweg“: nur Mindest-Feuerwehrleute, „Hausnotruf“: Patient erst später)
    if (mt && !involved.length && !page.missing && !Object.keys(needs).length && w <= 0 && f <= 0) {
      const a2 = mt.additional || {};
      const per = (k) => +a2['average_min_' + k + '_personnel'] || 0;
      if (per('fire')) needs.firetrucks = Math.max(1, Math.ceil(per('fire') / 9));
      if (per('police')) needs.police_cars = Math.max(1, Math.ceil(per('police') / 2));
      if (per('thw')) needs.thw_personnel = Math.max(1, Math.ceil(per('thw') / 6));
      if (per('ambulance')) needs.ambulances = Math.max(1, Math.ceil(per('ambulance') / 2));
      if (!Object.keys(needs).length && (+a2.possible_patient_min || 0) > 0) needs[a2.allow_ktw_instead_of_rtw && !vehForKey('ambulances').length ? 'ktw' : 'ambulances'] = +a2.possible_patient_min;
    }
    // Intensivverlegung: das Spiel lässt nur einen ITW zu, keinen normalen RTW
    if (/Intensivverlegung/i.test(m.caption || (mt && mt.name) || '') && needs.ambulances) {
      const have = all.filter((t) => REQ.itw.includes(t)).length;
      needs.itw = Math.max(0, needs.ambulances - have); delete needs.ambulances; if (!needs.itw) delete needs.itw;
    }
    return { needs, water: Math.max(0, w), foam: Math.max(0, f), pump: Math.max(0, pu) };
  }

  let typeLimits = {};
  function rebuildTypeLimits() {
    typeLimits = {};
    Object.entries(json(S.maxEntfernungTyp, {})).forEach(([name, km]) => { typeIdsByName(name).forEach((id) => { typeLimits[id] = +km; }); });
  }
  // Alte Einsätze außerhalb (abgeschaltete Leitstellen) nachts mit weit entfernten freien Fahrzeugen abarbeiten
  let farMid = 0; const farLogged = new Set(); const farCache = new Map(); let FREE_BY_TYPE = {};
  const nightHours = () => { const h = new Date().getHours(), a = +S.nachtVon || 0, b = +S.nachtBis || 0; return a <= b ? h >= a && h < b : h >= a || h < b; };
  // Einsatz liegt an einer abgeschalteten Leitstelle (nächste Wache hängt dort) – nie freigeben
  function outsideLS(m) {
    if (!farCache.has(m.id)) {
      const B = watchB || anaB; if (!B || !B.length) return false;
      const lsOff = new Set(B.filter((b) => b.building_type === 7 && b.enabled === false).map((b) => b.id));
      let best = null, bd = Infinity; for (const b of B) { if (!GEN_TYPES.has(b.building_type)) continue; const d = haversine(+m.latitude, +m.longitude, b.latitude, b.longitude); if (d < bd) { bd = d; best = b; } }
      farCache.set(m.id, !!(best && lsOff.has(best.leitstelle_building_id)));
    }
    return farCache.get(m.id);
  }
  function farClean(m) {
    if (!S.altAufraeumen || !nightHours() || m.user_id !== GD.userId) return false;
    const ok = outsideLS(m);
    if (ok && !farLogged.has(m.id)) { farLogged.add(m.id); log(`Aufräumen: ${m.caption} liegt außerhalb (abgeschaltete Leitstelle) – nachts dürfen auch weit entfernte freie Fahrzeuge fahren`, 'ok'); }
    return ok;
  }
  const maxDistFor = (type) => {
    if (farMid) return (FREE_BY_TYPE[type] || 0) >= 8 ? (+S.altAufraeumenKm || 300) : 30; // Aufräumen weit weg: nur mit Typen, von denen reichlich frei ist – knappe (DGL, BRmG R …) höchstens 30 km
    if (typeLimits[type] > 0) return typeLimits[type]; // eigene Grenze je Typ gilt auch über der allgemeinen (z. B. Hubschrauber 100 km)
    return S.maxEntfernungKm > 0 ? S.maxEntfernungKm : Infinity;
  };

  // Fahrzeuge, die ausgebildetes Personal brauchen, aber (noch) nicht genug davon haben, kann das Spiel nicht alarmieren
  let unmanned = new Set();
  let apiFetchedAt = 0;
  // ================================================================== Verband: Einsätze freigeben (Teilen-Regeln)
  const shared = lsGet('lssbot_shared', {});   // Einsatz -> offen bis (ms), 1 = Sicherheitswache
  const sharedCap = lsGet('lssbot_shared_cap', {}); // Einsatz -> Name, Credits, Schlussfahrzeug
  { const nowM = Date.now(); let ch = 0; Object.keys(shared).forEach((id) => { if (shared[id] > nowM && !sharedCap[id]) { shared[id] = 2; ch++; } }); if (ch) lsSet('lssbot_shared', shared); } // alte Schein-Endzeiten (Alteinsätze) entfernen
  const waitSince = {};                        // Einsatz -> seit wann nichts geschickt werden kann
  const shareTimes = [];
  const BASIC_KEYS = new Set(['firetrucks', 'ambulances', 'police_cars', 'ktw', 'oneof_police_patrol_or_motorcycle', 'oneof_police_patrol_or_civil_patrol', 'Wasser (l)', 'water', 'foam']);
  function inAllianceArea(m) {
    const [la, lo] = String(S.teilenMitte || '53.5511,9.9937').split(',').map(Number);
    const max = +S.teilenMaxKm || 0; if (!max || !m.latitude) return true;
    return haversine(+m.latitude, +m.longitude, la, lo) <= max * 1000;
  }
  // Bonus-Tage: Ende aus „TT.MM.(JJJJ) HH:MM“ oder „HH:MM“ (heute, sonst morgen)
  function bonusEnd() {
    const x = String(S.bonusBis || '').trim(); if (!x) return 0;
    let m = x.match(/^(\d{1,2})\.(\d{1,2})\.?(\d{2,4})?\s*,?\s*(\d{1,2})[:.](\d{2})/);
    if (m) { const n = new Date(); let y = m[3] ? +m[3] : n.getFullYear(); if (y < 100) y += 2000; const d = new Date(y, +m[2] - 1, +m[1], +m[4], +m[5]); if (!m[3] && d.getTime() < Date.now() - 180 * 864e5) d.setFullYear(y + 1); return d.getTime(); }
    m = x.match(/^(\d{1,2})[:.](\d{2})/);
    if (m) { const d = new Date(); d.setHours(+m[1], +m[2], 0, 0); if (d.getTime() < (+S.bonusSeit || Date.now())) d.setDate(d.getDate() + 1); return d.getTime(); }
    return 0;
  }
  function bonusOn() {
    if (!S.bonusTage) return false;
    if (!S.bonusSeit) { S.bonusSeit = Date.now(); save(); }
    const e = bonusEnd();
    if (e && Date.now() >= e) {
      S.bonusTage = false; S.bonusBis = ''; save(); try { syncFields(); } catch (e2) {}
      log('Bonus-Tage vorbei – normale Freigabe-Regeln gelten wieder', 'ok'); try { push('🎉 Bonus-Tage vorbei', 'Normale Freigabe-Regeln gelten wieder.'); } catch (e2) {}
      return false;
    }
    return true;
  }
  function shareAllowed(m, missing) {
    if (!inAllianceArea(m)) return false; // außerhalb des Verbandsgebiets nie freigeben
    if (m.sw) return 'sw';
    const mt = GD.missionTypes[String(m.mtid)] || {};
    if (/event/i.test(mt.additional?.filter_id || '') || /^Event/i.test(m.caption || '')) return false; // Event-Einsätze: keine Freigabe nötig
    if (bonusOn()) { // Bonus-Tage: Kleinsteinsatzregel ausgesetzt, nur reine RD-Einsätze bleiben tabu
      const rq = Object.entries(mt.requirements || {}).filter(([, n]) => +n > 0);
      return rq.length ? 'bonus' : false;
    }
    if ((+mt.average_credits || 0) < (+S.teilenMinCredits || 0)) return false; // kleine Einsätze macht der Bot selbst
    const miss = Object.keys(missing || {});
    if (miss.some((k) => !BASIC_KEYS.has(k))) return 'sonder';           // fehlt ein Sonderfahrzeug: immer erlaubt
    const req = Object.entries(mt.requirements || {}).filter(([, n]) => +n > 0);
    if (!req.length) return false;                                         // reiner RD-Einsatz
    if (req.every(([k, n]) => BASIC_KEYS.has(k) && +n <= 2)) return false; // Kleinsteinsatz (1–2 LF/RTW/FuStW)
    return 'gross';
  }
  const mState = {}; // Einsatz -> Bundesland
  // true = freigeben erlaubt, false = Land nicht erlaubt (endgültig), null = Land unbekannt (später erneut prüfen)
  async function missionShareState(m) {
    const allow = String(S.teilenLaender || '').split(/[,\s]+/).filter(Boolean);
    if (!allow.length) return true;
    if (!mState[m.id]) {
      const pa = (String(m.address || '').match(/\b(\d{5})\b/) || [])[1];
      let st = plzState(pa);
      if (!st || st === 'DE-?') { try { st = await stateAt(m.latitude, m.longitude); } catch (e) { st = ''; } }
      if (st && st !== 'DE-?') mState[m.id] = st;
    }
    const st = mState[m.id];
    if (!st) return null; // unbekannt: diesmal nicht freigeben, nicht dauerhaft sperren
    return allow.includes(st);
  }
  const endRecheck = new Set();
  const shareGone = new Map(); // Einsatz -> wie viele Runden er schon nicht mehr in der Liste war
  const isLeadType = (t) => CLOSE_TYPES.has(+t) || /ELW|^FüKw|^FüKW|FüKomKW|FmKW|Einsatzleitung/i.test(tname(t) || '');
  // eigene Endzeit aus der Rückmeldung im Einsatz wiederfinden („ELW ab 06:22 Uhr“) – falls die Freigabe intern verloren ging
  const ownEndFromPage = (d) => {
    let best = 0;
    d.querySelectorAll('#mission_replies li, #mission_replies div').forEach((li) => {
      const t = li.textContent.replace(/\s+/g, ' ');
      if (GD.userName && !t.includes(GD.userName)) return;
      const mm = t.match(/(?:ELW|FüKw|FüKW)\s+ab\s+(\d{1,2}):(\d{2})\s*Uhr/i); if (!mm) return;
      const at = new Date(); at.setHours(+mm[1], +mm[2], 0, 0);
      if (at.getTime() < Date.now() - 12 * 3600e3) at.setDate(at.getDate() + 1);
      if (at.getTime() > Date.now() + 12 * 3600e3) at.setDate(at.getDate() - 1);
      best = Math.max(best, at.getTime());
    });
    return best;
  };
  // Rückalarm-Links aller eigenen Schlussfahrzeuge (ELW, FüKW …) auf einer Einsatzseite – vor Ort und auf Anfahrt
  const LEAD_RX = /\b(ELW|FüKw|FüKW|FüKomKW|FmKW|Einsatzleitung|KdoW)\b/i;
  async function leadBackLinks(d) {
    let types = new Map((lastApiVehicles || []).map((x) => [x.id, x.vehicle_type]));
    const links = [...new Set([...d.querySelectorAll('a[href*="/backalarm"]')].map((a) => (a.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, '')))].filter((h) => /\/vehicles\/\d+\/backalarm/.test(h));
    const vid = (h) => +((h.match(/\/vehicles\/(\d+)\/backalarm/) || [])[1]);
    if (links.some((h) => !types.has(vid(h)))) { try { types = new Map((await getJSON('/api/vehicles')).map((x) => [x.id, x.vehicle_type])); } catch (e) {} }
    return links.filter((h) => {
      const id = vid(h); if (!id) return false;
      if (types.has(id)) return isLeadType(types.get(id));
      const a = d.querySelector(`a[href*="/vehicles/${id}/backalarm"]`); const row = a && a.closest('tr'); // unbekannt: am Text der Zeile erkennen
      return !!(row && LEAD_RX.test(row.textContent) && !/KdoW-(LNA|OrgL)/i.test(row.textContent));
    });
  }
  async function shareMission(m, why, missing) {
    if (!inAllianceArea(m)) return false;
    if (outsideLS(m)) { shared[m.id] = -1; lsSet('lssbot_shared', shared); return false; } // an abgeschalteter Leitstelle (NI/MV): nie freigeben
    const okState = await missionShareState(m);
    if (okState === false) { shared[m.id] = -1; lsSet('lssbot_shared', shared); return false; } // außerhalb (z. B. NI/MV): nie freigeben
    if (okState == null) return false; // Land (noch) unbekannt
    const now = Date.now();
    while (shareTimes.length && shareTimes[0] < now - 3600e3) shareTimes.shift();
    if (shareTimes.length >= (+S.teilenMaxProStd || 10)) return false;
    const html = await getText('/missions/' + m.id); const d = P(html);
    const btn = [...d.querySelectorAll('a[href*="/missions/"]')].find((a) => new RegExp(`/missions/${m.id}/alliance(\\?|$)`).test(a.getAttribute('href') || ''));
    if (!btn) {
      const end = ownEndFromPage(d); // schon von uns freigegeben? dann die alte Endzeit weiter einhalten
      if (end > Date.now()) { shared[m.id] = end; if (!sharedCap[m.id]) { const mt0 = GD.missionTypes[String(m.mtid)] || {}; sharedCap[m.id] = { c: m.caption, cr: +mt0.average_credits || 0, cl: closerOf(m) }; lsSet('lssbot_shared_cap', sharedCap); } lsSet('lssbot_shared', shared); log(`${m.caption}: Freigabe wiedergefunden – ${closerOf(m)} erst ab ${new Date(end).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`, 'fr'); return false; }
      shared[m.id] = 2; lsSet('lssbot_shared', shared); return false;
    } // schon (von jemandem) freigegeben oder nicht möglich – keine eigene Endzeit, also auch keine Schlussfahrzeug-Regel
    const mt = GD.missionTypes[String(m.mtid)] || {};
    const bonus = bonusOn(); // Grundlage ist immer die normale Vergütung (average_credits), nicht die verdoppelte
    const big = bonus ? (+mt.average_credits || 0) > 5000 : (+mt.average_credits || 0) >= 5000;
    const until = why === 'sw' ? 1 : now + (bonus ? (big ? 90 : 30) : (big ? 180 : 60)) * 60e3;
    const hhmm = until > 1 ? new Date(until).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : '';
    const text = until > 1 ? `${closerOf(m)} ab ${hhmm} Uhr` : ''; // Endzeit = ab dann darf das Schlussfahrzeug fahren
    if (until > 1) { // Schlussfahrzeug-Regel: ALLE eigenen Führungsfahrzeuge (vor Ort und auf Anfahrt) VOR der Freigabe abziehen – sonst Ärger im Verband
      const lead = await leadBackLinks(d);
      if (lead.length) {
        if (S.testmodus) log(`${m.caption}: würde ${lead.length} Schlussfahrzeug(e) vor der Freigabe zurückholen (Test)`, 'fr');
        else {
          for (const h of lead) await act(h);
          log(`${m.caption}: ${lead.length} Schlussfahrzeug(e) vor der Freigabe zurückgeholt`, 'ok');
          await sleep(2500);
          const left = await leadBackLinks(P(await getText('/missions/' + m.id)));
          if (left.length) { log(`${m.caption}: noch ${left.length} Schlussfahrzeug(e) am Einsatz – Freigabe verschoben`, 'warn'); return false; }
        }
      }
    }
    log(`Verband: gebe ${m.caption} frei${text ? ' – „' + text + '“' : ' (Sicherheitswache)'}${S.testmodus ? ' (Test)' : ''}`, 'fr');
    if (!(await act(btn.getAttribute('href').replace(/^https?:\/\/[^/]+/, '')))) return false;
    shareTimes.push(now); shared[m.id] = until; lsSet('lssbot_shared', shared); rep('freigaben');
    if (until > 1 && !S.testmodus) { // eigener ELW/FüKw ist schon dort: bis zur Endzeit zurückholen (Schlussfahrzeug-Regel)
      const types = new Map((lastApiVehicles || []).map((x) => [x.id, x.vehicle_type]));
      const back = [...new Set([...d.querySelectorAll('a[href*="/backalarm"]')].map((a) => (a.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, '')).filter((h) => { const vid = +((h.match(/\/vehicles\/(\d+)\/backalarm/) || [])[1]); return vid && isLeadType(types.get(vid)); }))];
      for (const h of back) await act(h);
      if (back.length) log(`${m.caption}: ${back.length} ELW/FüKw zurückgeholt – darf erst ab Endzeit kommen`, 'ok');
    }
    sharedCap[m.id] = { c: m.caption, cr: +mt.average_credits || 0, cl: closerOf(m) }; lsSet('lssbot_shared_cap', sharedCap); renderReport();
    const need = needText(missing, true);
    if (need && S.verbandChatAn && (+mt.average_credits || 0) >= (+S.chatMinCredits || 0) && chatOk()) await postReply(m, `Bitte noch: ${need}${text ? ' · ' + text : ''}`, true, need);
    else if (text) await postReply(m, text, false);
    return true;
  }
  // Rückmeldung im Einsatz schreiben – mit chat=true zusätzlich im Verbandschat
  const chatPosted = lsGet('lssbot_chat_posted', {}); // Einsatz -> { n, t, txt }
  const chatTimes = lsGet('lssbot_chat_times', []);
  const isNight = () => { if (!S.nachtModus) return false; const h = new Date().getHours(), a = +S.nachtVon || 0, b = +S.nachtBis || 0; return a <= b ? h >= a && h < b : h >= a || h < b; };
  const chatOk = () => { if (isNight()) return false; const now = Date.now(); while (chatTimes.length && chatTimes[0] < now - 3600e3) chatTimes.shift(); if (chatTimes.length && now - chatTimes[chatTimes.length - 1] < (+S.chatAbstandMin || 5) * 60e3) return false; return chatTimes.length < (+S.chatMaxProStd || 3); };
  const needText = (missing, openNow) => { const o = {}; Object.entries(missing || {}).forEach(([k, n]) => { if (openNow && CLOSE_KEYS.includes(k)) return; o[k] = n; }); return missTxt(o); };
  async function postReply(m, text, chat, need) {
    chat = false; // nie in den Verbandschat – nur Rückmeldung im Einsatz
    if (S.testmodus) { log(`Verband (Test): ${chat ? 'Chat' : 'Rückmeldung'} „${text}“ – ${m.caption}`, 'fr'); return true; }
    const d2 = P(await getText('/missions/' + m.id));
    const inp = d2.querySelector('[name="mission_reply[content]"]'); const form = inp && inp.closest('form');
    if (!form) { log(`Verband: Rückmeldung für ${m.caption} konnte nicht geschrieben werden – bitte von Hand: „${text}“`, 'err'); return false; }
    const pairs = [];
    [...form.querySelectorAll('input,textarea,select')].forEach((i) => {
      if (!i.name || i.type === 'submit') return;
      if (i.name === 'mission_reply[alliance_chat]') return; // unten gesetzt
      if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return;
      pairs.push([i.name, i.name === 'mission_reply[content]' ? text : i.value]);
    });
    if (!pairs.some(([k]) => k === 'mission_reply[content]')) pairs.push(['mission_reply[content]', text]);
    pairs.push(['mission_reply[alliance_chat]', '0']);
    const ok = await post(form.getAttribute('action') || '/mission_replies', pairs);
    if (ok && chat) {
      chatTimes.push(Date.now()); lsSet('lssbot_chat_times', chatTimes);
      const c = chatPosted[m.id] || { n: 0 }; c.n++; c.t = Date.now(); c.txt = need || text; chatPosted[m.id] = c; lsSet('lssbot_chat_posted', chatPosted);
      log(`Verbandschat · ${m.caption}: „${text}“`, 'fr');
    }
    return ok;
  }
  // Verbandschat lesen: „Alteinsatz“-Warnungen zu eigenen Einsätzen und Erwähnungen (@Name)
  const urgent = lsGet('lssbot_urgent', {}); // Einsatz -> bis wann der Rest sofort (auch ELW/FüKw) geschickt wird
  const chatSeen = new Set(); let chatInit = false;
  function chatScan() {
    try {
      const lis = [...document.querySelectorAll('#mission_chat_messages li')];
      const me = (GD.userName || '').toLowerCase();
      lis.forEach((li) => {
        const stamp = (li.querySelector('.mission_chat_message_username') || {}).title || '';
        const who = ((li.querySelector('.chat-username') || {}).textContent || '').replace(/:\s*$/, '').trim();
        const txt = ((li.querySelector('.chat-message-text') || {}).textContent || '').trim();
        const key = stamp + '|' + who + '|' + txt.slice(0, 80);
        if (chatSeen.has(key)) return; chatSeen.add(key);
        if (!chatInit) return; // beim Start nur merken, nicht reagieren
        if (who.toLowerCase() === me) return;
        const a = li.querySelector('a[href*="/missions/"]'); const mid = a ? +((a.getAttribute('href').match(/\/missions\/(\d+)/) || [])[1]) : 0;
        const cap = ((li.querySelector('[class^="chat_m_caption"]') || {}).textContent || '').trim();
        if (mid && shared[mid] >= 1 && /Alteinsatz|gelöscht|Rest jetzt/i.test(txt)) {
          urgent[mid] = Date.now() + 4 * 3600e3; lsSet('lssbot_urgent', urgent);
          const rs = recentlySent.get(mid); if (rs) rs.t = 0;
          log(`Verbandschat · ${cap || mid}: ${who} meldet Alteinsatz – schicke den Rest sofort, auch ELW/FüKw`, 'fr');
        }
        if (me && txt.toLowerCase().includes('@' + me)) { log(`Verbandschat · ${who}${cap ? ' ' + cap : ''}: „${txt.slice(0, 160)}“`, 'warn'); notify('💬 Verband: ' + who, (cap ? cap + ' – ' : '') + txt.slice(0, 200)); }
      });
      chatInit = true;
    } catch (e) {}
  }
  setInterval(() => { if (running) chatScan(); }, 30e3);
  const pumpAt = new Map(); // Verbandseinsatz -> nächster Pumpen-Hilfe-Versuch
  const lueckeAt = new Map(); // Verbandseinsatz -> nächster Lückenfüller-Versuch
  // angekündigte Endzeit in den Rückmeldungen („ELW ab 14:30 Uhr“) – ab dann darf das Schlussfahrzeug fahren
  function closerTimeOf(html) {
    const bd = P(html).body; const txt = bd ? bd.textContent.replace(/\s+/g, ' ') : '';
    const all = [...txt.matchAll(/(?:ELW|FüKw|Schlussfahrzeug)[^0-9]{0,25}?ab\s+(\d{1,2})[:.](\d{2})/gi)];
    if (!all.length) return 0;
    const mm = all[all.length - 1]; const d = new Date(); d.setHours(+mm[1], +mm[2], 0, 0);
    let t = d.getTime(); if (t - Date.now() > 12 * 3600e3) t -= 864e5; if (Date.now() - t > 12 * 3600e3) t += 864e5;
    return t;
  }
  const isShared = (id) => shared[id] >= 1; // jemals freigegeben (auch nach der Endzeit: der Verband ist noch dort)
  const isOpenShared = (id) => shared[id] > 1 && shared[id] > Date.now() && !(urgent[id] > Date.now());   // freigegeben und Endzeit noch nicht erreicht (außer bei Alteinsatz-Warnung)
  // Schlussfahrzeug: Feuerwehr/GSL der ELW, Polizei der FüKw – erst nach Ablauf der Zeit
  const CLOSE_KEYS = ['battalion_chief_vehicles', 'mobile_command_vehicles', 'fukw', 'seg_elw', 'thw_command', 'thw_command_2', 'thw_command_3', 'mountain_command']; // alle Führungsfahrzeuge erst ab Endzeit
  const CLOSE_TYPES = new Set([3, 34, 78, 128, 129, 51, 59, 144, 145, 147, 151]); // ELW 1/2, AB-ELW, ELW Drohne, FüKW Pol, ELW SEG, THW-Führung (FüKW/FüKomKW/FmKW), ELW Bergrettung
  function closerOf(m) {
    const mt = GD.missionTypes[String(m.mtid)] || {}; const req = mt.requirements || {};
    const pol = /police/i.test(mt.additional?.filter_id || '') || (+req.fukw > 0 && !(+req.battalion_chief_vehicles > 0));
    return pol ? 'FüKw' : 'ELW';
  }
  const stuck = lsGet('lssbot_stuck', {});   // Einsatz -> seit wann nichts nachgeschickt werden kann
  const gaveUp = lsGet('lssbot_gaveup', {}); // Einsatz -> bis wann aufgegeben
  async function recallMission(m, mtxt, mins) {
    const d = P(await getText('/missions/' + m.id));
    const links = [...new Set([...d.querySelectorAll('a[href*="/backalarm"]')].map((a) => (a.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, '')).filter((h) => /^\/vehicles\/\d+\/backalarm/.test(h)))];
    delete stuck[m.id]; lsSet('lssbot_stuck', stuck);
    if (!links.length) return;
    log(`${m.caption}: hängt seit ${Math.round(mins)} Min. (fehlt ${mtxt}) – ${links.length} Fahrzeug${links.length > 1 ? 'e' : ''} werden abgezogen${S.testmodus ? ' (Test)' : ''}`, 'warn');
    let n = 0;
    for (const h of links) { if (await act(h)) n++; }
    gaveUp[m.id] = Date.now() + 6 * 3600e3; lsSet('lssbot_gaveup', gaveUp);
    if (!S.testmodus) rep('abgezogen', n);
  }
  const sentAt = new Map();                       // Fahrzeug -> Zeitpunkt der Alarmierung
  const noGo = lsGet('lssbot_nogo', {});          // Fahrzeug -> gesperrt bis (fuhr nach Alarm nicht los)
  const noGoCrew = lsGet('lssbot_nogo_crew', {});  // Fahrzeug -> Besatzung beim Sperren (mehr Leute = Sperre aufheben)
  let noCrew = new Set();                          // Fahrzeuge ganz ohne Besatzung
  const lastUse = lsGet('lssbot_lastuse', {}); let lastUseSaved = 0;
  function trackUse(apiVehicles) {
    const now = Date.now();
    (apiVehicles || []).forEach((v) => { if (lastUse[v.id] == null || [3, 4, 5, 7].includes(v.fms_real)) lastUse[v.id] = [3, 4, 5, 7].includes(v.fms_real) ? now : (lastUse[v.id] ?? now); });
    if (now - lastUseSaved > 300e3) { lastUseSaved = now; const ids = new Set((apiVehicles || []).map((v) => v.id)); Object.keys(lastUse).forEach((k) => { if (!ids.has(+k)) delete lastUse[k]; }); lsSet('lssbot_lastuse', lastUse); }
  }
  const idleDays = (id) => (lastUse[id] ? (Date.now() - lastUse[id]) / 86400e3 : 0);
  function idleVehicles(apiVehicles) { const lim = +S.ungenutztTage || 0; return lim > 0 ? (apiVehicles || []).filter((v) => idleDays(v.id) >= lim) : []; }
  function updateUnmanned(apiVehicles) {
    trackUse(apiVehicles);
    const u = new Set(), nc = new Set(), now = Date.now();
    (apiVehicles || []).forEach((v) => {
      const t = training(v.vehicle_type);
      const a = v.assigned_personnel_count || 0;
      if (t.keys.length && t.max > 0 && a < t.min) u.add(v.id);
      if (t.max > 0 && a === 0) { u.add(v.id); nc.add(v.id); } // ohne Besatzung fährt es nicht los
      if (noGo[v.id] > now && (noGoCrew[v.id] != null ? a > noGoCrew[v.id] : (!t.keys.length && a >= Math.max(1, t.min || 1)))) { delete noGo[v.id]; delete noGoCrew[v.id]; lsSet('lssbot_nogo', noGo); lsSet('lssbot_nogo_crew', noGoCrew); } // inzwischen mehr Personal: Sperre aufheben
      if (noGo[v.id] > now) u.add(v.id);
    });
    Object.keys(noGo).forEach((k) => { if (noGo[k] < now) { delete noGo[k]; delete noGoCrew[k]; } });
    unmanned = u; noCrew = nc;
  }
  function select(page, needsIn, wNeed, fNeed, pNeed = 0) {
    const ign = new Set(ids(S.ignorierteFahrzeuge));
    const pool = page.vehicles.filter((v) => !ign.has(v.id) && !unmanned.has(v.id) && !isReserved(v.id) && v.dist <= maxDistFor(v.type) && atSceneAllowed(v));
    const byId = new Map(page.vehicles.map((v) => [v.id, v]));
    const used = new Set(), chosen = [], needs = Object.assign({}, needsIn);
    const towing = new Set(); // Zugfahrzeuge, die schon einen Anhänger ziehen
    function take(v) {
      const list = [v];
      if (v.tractive && !v.tractiveRandom) {
        const tv = byId.get(v.tractive);
        if (!tv || towing.has(tv.id)) return false;
        if (!used.has(tv.id)) { if (tv.dist > maxDistFor(tv.type)) return false; list.push(tv); }
        towing.add(tv.id);
      } else if (v.tractiveRandom && v.possibleTractive.length) {
        const sameB = (x) => v.tractiveAnyBuilding || !v.building || !x.building || x.building === v.building; // „beliebiges Zugfahrzeug“ nimmt das Spiel nur von derselben Wache
        let tv = page.vehicles.find((x) => used.has(x.id) && !towing.has(x.id) && v.possibleTractive.includes(x.type) && sameB(x));
        if (!tv) { const cand = pool.filter((x) => v.possibleTractive.includes(x.type) && !used.has(x.id) && x.id !== v.id && !x.tractive && sameB(x)); cand.sort((a, b) => ((training(a.type).keys.length ? 1 : 0) - (training(b.type).keys.length ? 1 : 0)) || (a.dist - b.dist)); tv = cand[0]; if (!tv) return false; list.push(tv); } // lieber ein normales Fahrzeug als Zugfahrzeug als ein Sonderfahrzeug (z. B. Dekon-P)
        towing.add(tv.id);
      }
      list.forEach((x) => { used.add(x.id); chosen.push(x.id); dec(needs, x.type); });
      return true;
    }
    const order = Object.keys(needs).sort((a, b) => (vehForKey(a).length || 999) - (vehForKey(b).length || 999));
    for (const k of order) { const types = new Set(vehForKey(k)); if (!types.size) continue; for (const v of pool) { if (needs[k] <= 0) break; if (!used.has(v.id) && types.has(v.type)) take(v); } }
    let sw = chosen.reduce((s, i) => s + water(byId.get(i).type), 0);
    for (const v of pool) { if (sw >= wNeed) break; const x = water(v.type); if (x > 0 && !used.has(v.id) && !v.tractive && take(v)) sw += x; }
    let sf = chosen.reduce((s, i) => s + foam(byId.get(i).type), 0);
    for (const v of pool) { if (sf >= fNeed) break; const x = foam(v.type); if (x > 0 && !used.has(v.id) && !v.tractive && take(v)) sf += x; }
    // Pumpenleistung: erst reine Wasserschaden-Pumpen, dann Löschfahrzeuge mit Pumpe
    let sp = chosen.reduce((s, i) => s + pumpCap(byId.get(i).type), 0);
    if (pNeed > 0) for (const v of pool.slice().sort((a, b) => (pumpWater(b.type) - pumpWater(a.type)) || (a.dist - b.dist))) { if (sp >= pNeed) break; const x = pumpCap(v.type); if (x > 0 && !used.has(v.id) && take(v)) sp += x; }
    // Zugfahrzeug geht ohne seinen Anhänger? Wenn der Anhänger hier noch gebraucht wird, mitschicken –
    // später kann er nicht mehr allein fahren (z. B. MLW 4 ohne Anh SwPu, obwohl Schmutzwasserpumpen fehlen)
    const isTrl = (t) => !!(GD.vehicleTypes[String(t)] || {}).isTrailer;
    const stillNeeded = (t) => Object.keys(needs).some((k) => needs[k] > 0 && vehForKey(k).includes(t)) || (pNeed > sp && pumpCap(t) > 0);
    for (const id of chosen.slice()) {
      const tv = byId.get(id); if (!tv || towing.has(tv.id) || isTrl(tv.type)) continue;
      const sameSt = (x) => (x.building && tv.building ? x.building === tv.building : Math.abs(x.dist - tv.dist) < 0.05);
      const tr = pool.find((x) => !used.has(x.id) && isTrl(x.type) && (x.tractive === tv.id || (x.tractiveRandom && x.possibleTractive.includes(tv.type) && sameSt(x))) && stillNeeded(x.type));
      if (!tr) continue;
      towing.add(tv.id); used.add(tr.id); chosen.push(tr.id); dec(needs, tr.type); sp += pumpCap(tr.type);
    }
    const missing = {};
    Object.entries(needs).forEach(([k, n]) => { if (n > 0) missing[k] = n; });
    if (pNeed > 0 && sp < pNeed) missing['Pumpenleistung (l/min)'] = pNeed - sp;
    if (sw < wNeed) missing['Wasser (l)'] = wNeed - sw;
    if (sf < fNeed) missing['Sonderlöschmittel (l)'] = fNeed - sf;
    return { chosen, missing };
  }

  // ================================================================== Alarmierung
  let stuckRounds = 0;
  const fillLogged = new Set();
  const shareRoom = (here) => (+S.teilenEigeneFzg > 0 ? Math.max(0, +S.teilenEigeneFzg - (here || []).length) : 1e9);
  // Freigegebener Einsatz: nur wenige eigene Fahrzeuge – bevorzugt ein normales LF bzw. einen FuStW, nie Anhänger/Zugfahrzeug einzeln
  function shareCap(chosen, room, page) {
    const vs = chosen.map((id) => page.vehicles.find((x) => x.id === id)).filter((v) => v && !isLeadType(v.type));
    if (room >= vs.length) return vs.map((v) => v.id);
    if (room <= 0) return [];
    const trl = (t) => !!(GD.vehicleTypes[String(t)] || {}).isTrailer;
    const towers = new Set(vs.filter((v) => trl(v.type)).map((v) => v.tractive).filter(Boolean));
    const solo = vs.filter((v) => !trl(v.type) && !towers.has(v.id));
    const basic = solo.filter((v) => REQ.firetrucks.includes(v.type) || REQ.police_cars.includes(v.type));
    return [...basic, ...solo.filter((v) => !basic.includes(v))].slice(0, room).map((v) => v.id);
  }
  const coinDay = () => new Date().toISOString().slice(0, 10);
  const coinStat = lsGet('lssbot_coins', { day: coinDay(), n: 0, total: 0 });
  async function tryFinishWithCoins(m, page) {
    if (!S.coinFinish || !page.finishCoins) return false;
    try { if (shared[m.id] > 0) return false; } catch (e) {} // im Verband freigegeben: andere fahren hin – nicht mit Coins wegschnappen
    const credits = +m.average_credits || 0;
    if (credits < S.coinMinCredits) return false;
    const cost = page.finishCoins.cost;
    if (cost == null || cost > S.coinMaxKosten) return false;
    if (coinStat.day !== coinDay()) { coinStat.day = coinDay(); coinStat.n = 0; }
    if (coinStat.n >= S.coinMaxProTag) return false;
    if (liveCoins == null) liveCoins = +(await getJSON('/api/credits')).coins_user_current;
    if (liveCoins - cost < S.coinReserve) return false;
    log(`${m.caption}: mit ${cost} Coins fertiggestellt (Ø ${fmt(credits)} Credits)${S.testmodus ? ' (Test)' : ''}`, 'buy');
    const ok = await act(page.finishCoins.href);
    if (ok && !S.testmodus) { liveCoins -= cost; coinStat.n++; coinStat.total += cost; lsSet('lssbot_coins', coinStat); recentlySent.set(m.id, { t: Date.now(), vehicles: [] }); rep('coins', cost); rep('fertigCoins'); }
    return ok;
  }
  const frDone = new Set();
  const frRetry = new Map(); // Verband: kein Fahrzeug frei/in Reichweite → nach ein paar Minuten erneut prüfen
  const skipSeen = new Map();
  const massMid = new Set(); // Massenanfall-Einsätze, die trotz „nur komplett“ mit dem Vorhandenen starten dürfen
  const recentlySent = new Map(); // missionId -> { t, vehicles: [{id, type}] }
  const skipTimes = []; let lastSkipNotify = 0;
  let lastPass = { sent: 1 }, idleLogged = false;
  // missionId -> Set der bereits gezählten Engpässe – gespeichert, damit ein Neustart denselben Einsatz nicht nochmal zählt
  const engCounted = new Map(Object.entries(lsGet('lssbot_eng_counted', {})).map(([id, ks]) => [+id, new Set(ks)]));
  const saveEngCounted = () => { const o = {}; engCounted.forEach((v, k) => { o[k] = [...v]; }); lsSet('lssbot_eng_counted', o); };
  // Engpass-Zähler altern lassen: einmal am Tag auf 75 % – alte Spitzen verblassen, aktuelle Engpässe bleiben oben
  { const last = +(lsGet('lssbot_eng_decay', 0)) || 0; if (Date.now() - last > 24 * 3600e3) { if (last) { Object.keys(ENG).forEach((k) => { ENG[k] = Math.floor(ENG[k] * 0.75); ENGC[k] = Math.floor((ENGC[k] || 0) * 0.75); if (!ENG[k]) { delete ENG[k]; delete ENGC[k]; } }); saveEng(); } lsSet('lssbot_eng_decay', Date.now()); } }
  const reserved = new Map();     // vehicleId -> bis wann reserviert (gerade alarmiert, Spiel-Daten hinken hinterher)
  const isReserved = (id) => { const t = reserved.get(id); if (!t) return false; if (t < Date.now()) { reserved.delete(id); return false; } return true; };
  let dispatchChain = Promise.resolve();
  const exclusive = (fn) => (dispatchChain = dispatchChain.then(fn, fn)); // nie zwei Alarmierungen gleichzeitig
  const missTxt = (missing) => Object.entries(missing).map(([k, n]) => (k.includes('(l/min)') ? fmt(n) + ' l/min Pumpenleistung' : k.includes('(l)') ? fmt(n) + ' l ' + keyLabel(k) : n + '× ' + keyLabel(k))).join(', ');

  // Fahrzeit lernen: Alarmierung → Status 4 (am Einsatzort), Sekunden je km (inkl. Ausrücken)
  const driveTrack = new Map();
  const DRIVE = lsGet('lssbot_drive', { kmS: 0, n: 0 });
  function driveLearn(apiVehicles) {
    if (!driveTrack.size) return;
    const now = Date.now(), byId = new Map((apiVehicles || []).map((v) => [v.id, v]));
    let changed = false;
    for (const [id, o] of driveTrack) {
      const v = byId.get(id);
      if (!v || now - o.t > 3 * 3600e3) { driveTrack.delete(id); continue; }
      if (v.fms_real === 4) {
        const smp = (now - o.t) / 1000 / o.d; driveTrack.delete(id);
        if (smp < 15 || smp > 400) continue;
        DRIVE.n = (DRIVE.n || 0) + 1;
        DRIVE.kmS = DRIVE.n <= 20 ? ((DRIVE.kmS || 0) * (DRIVE.n - 1) + smp) / DRIVE.n : DRIVE.kmS * 0.97 + smp * 0.03;
        changed = true;
      } else if (v.fms_real === 1 || v.fms_real === 2) driveTrack.delete(id); // zurückgerufen
    }
    if (changed) lsSet('lssbot_drive', DRIVE);
  }
  // Sekunden je km für Planungen: gelernt (ab 10 Fahrten, +15 % Puffer), sonst 80
  const kmSec = () => (DRIVE.n >= 10 && DRIVE.kmS > 0 ? Math.min(300, Math.max(30, DRIVE.kmS * 1.15)) : 80);
  async function alarm(m, page, chosen) {
    const pairs = page.fields.slice();
    // Nur den Anhänger alarmieren, nie sein Zugfahrzeug: das Spiel schickt das Zugfahrzeug selbst mit.
    // Wird das Zugfahrzeug extra angeklickt, fährt es allein los und der Anhänger bleibt zu Hause.
    { const pv = (id) => (page.vehicles || []).find((x) => x.id === id); const isT = (t) => !!(GD.vehicleTypes[String(t)] || {}).isTrailer; const drop = new Set();
      chosen.forEach((id) => { const v = pv(id); if (!v || !isT(v.type)) return;
        if (v.tractive && !v.tractiveRandom) { if (chosen.includes(v.tractive)) drop.add(v.tractive); return; }
        const tv = chosen.map(pv).find((x) => x && !drop.has(x.id) && !isT(x.type) && v.possibleTractive.includes(x.type) && (v.tractiveAnyBuilding || !v.building || x.building === v.building)); if (tv) drop.add(tv.id); });
      if (drop.size) chosen = chosen.filter((id) => !drop.has(id)); }
    chosen.forEach((id) => { pairs.push(['vehicle_ids[]', String(id)]); if (page.modes[id] != null) pairs.push([`vehicle_mode[${id}]`, page.modes[id]]); });
    if (!S.testmodus) { const t0 = Date.now(); chosen.forEach((id) => sentAt.set(id, t0)); } // vor dem Abschicken merken (Wächter „zweiter Bot“)
    if (S.testmodus) return true;
    chosen.forEach((id) => { const pv = (page.vehicles || []).find((x) => x.id === id); if (pv && pv.dist >= 1.5 && pv.dist < 200) driveTrack.set(id, { t: Date.now(), d: pv.dist }); });
    await throttle();
    const body = new URLSearchParams(); pairs.forEach(([k, v]) => body.append(k, v));
    const r = await fetch(`/missions/${m.id}/alarm`, { method: 'POST', credentials: 'include', body, headers: { 'X-CSRF-Token': csrf() || '' } });
    if (!r.ok) return false;
    // Meldung des Spiels auswerten: „… hat nicht genügend Personal … oder nicht die richtige Ausbildung“
    try {
      const d = P(await r.text());
      const bad = new Set();
      d.querySelectorAll('.alert-danger, .alert.alert-danger, .alert-warning').forEach((al) => {
        if (!/nicht genügend Personal|richtige Ausbildung|kein Personal/i.test(al.textContent)) return;
        al.querySelectorAll('a[href*="/vehicles/"]').forEach((a) => { const id = +((a.getAttribute('href').match(/vehicles\/(\d+)/) || [])[1]); if (id) bad.add(id); });
      });
      if (bad.size) {
        const now = Date.now();
        bad.forEach((id) => { noGo[id] = now + 2 * 3600e3; const av = (lastApiVehicles || []).find((x) => x.id === id); noGoCrew[id] = av ? av.assigned_personnel_count || 0 : 0; unmanned.add(id); const i = chosen.indexOf(id); if (i >= 0) chosen.splice(i, 1); });
        lsSet('lssbot_nogo', noGo); lsSet('lssbot_nogo_crew', noGoCrew);
        log(`${m.caption}: Spiel meldet zu wenig/kein ausgebildetes Personal bei ${bad.size} Fahrzeug${bad.size > 1 ? 'en' : ''} – 2 Std. gesperrt`, 'warn');
        return chosen.length > 0;
      }
    } catch (e) {}
    return true;
  }

  // Im Chat nicht nach Rettungsdienst (Patienten macht jeder selbst) fragen, und nicht bei Einsätzen auf See
  const CHAT_NO_KEYS = new Set(['ambulances', 'nef', 'rth', 'ktw', 'ktw_b', 'patient_transport', 'naw', 'itw', 'lna', 'orgl']);
  const chatNeeds = (missing) => { const o = {}; Object.entries(missing || {}).forEach(([k, n]) => { if (!CHAT_NO_KEYS.has(k)) o[k] = n; }); return o; };
  const chatSkip = (m) => ((GD.missionTypes[String(m.mtid)] || {}).mission_categories || []).some((c) => c === 'coastal' || c === 'water_rescue');
  // Wechselnde Formulierungen, nie zweimal hintereinander dieselbe
  let lastPick = '';
  const pickText = (list) => { const c = list.filter((x) => x !== lastPick); const t = c[Math.floor(Math.random() * c.length)] || list[0]; lastPick = t; return t; };
  const remindSeen = new Map(); // Einsatz -> seit wann etwas fehlt (für Chat-Erinnerungen)
  const swMissNote = lsGet('lssbot_sw_miss', {});
  const swNote = lsGet('lssbot_sw_note', {}), swRemind = lsGet('lssbot_sw_remind', {}), endRemind = lsGet('lssbot_end_remind', {});
  // Warum wurde ein Einsatz (noch) nicht bedient? – für die Übersicht
  const REASON = new Map(), MACH = new Map();
  function noteReason(m, txt) { REASON.set(m.id, { t: Date.now(), txt, c: m.caption, cr: +m.average_credits || 0 }); }
  async function dispatchRound(apiVehicles, missions, onlyIds) {
    const inv = {};
    apiVehicles.forEach((v) => { if (v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4)) (inv[v.target_id] = inv[v.target_id] || []).push({ id: v.id, type: v.vehicle_type, fms: v.fms_real }); });
    recentlySent.forEach((r, mid) => {
      if (Date.now() - r.t > 300000) return;
      const known = new Set((inv[mid] || []).map((x) => x.id));
      r.vehicles.forEach((v) => { if (!known.has(v.id)) (inv[mid] = inv[mid] || []).push({ id: v.id, type: v.type, fms: 3 }); });
    });
    const ignT = new Set(ids(S.ignorierteEinsatztypen));
    // Verbands-Event-Einsätze (Verbandseinsatz ohne Besitzer): laut Verbandsregel sofort voll bedienen – kein Schlussfahrzeug, keine Rückmeldung, keine Freigabe
    const isEv = (m) => !!(S.eventModus && m.alliance_id && !m.user_id);
    const m2key = (m) => 'ev' + m.id;
    const isAlt = (m) => !!(S.altModus && ALT[m.id]); // Alteinsatz: Endzeit vorbei – Fehlendes schicken, inkl. ELW
    let own = missions.filter((m) => (m.user_id === GD.userId || isEv(m) || isAlt(m)) && (!onlyIds || onlyIds.has(m.id)));
    const bound = (m) => (inv[m.id] || []).length;
    own = own.slice().sort((a, b) => {
      const sa = bound(a) > 0 || +a.vehicle_state > 0, sb = bound(b) > 0 || +b.vehicle_state > 0;
      const ra = isEv(a) ? 2 : sa ? 0 : 1, rb = isEv(b) ? 2 : sb ? 0 : 1; // laufende eigene, dann neue eigene, zuletzt Event-Einsätze auffüllen
      if (ra !== rb) return ra - rb;
      if (sa) return S.lukrativZuerst ? ((+b.average_credits || 0) - (+a.average_credits || 0)) || (bound(b) - bound(a)) : bound(b) - bound(a); // laufende: die lukrativsten zuerst fertig machen
      return S.lukrativZuerst ? (+b.average_credits || 0) - (+a.average_credits || 0) : 0;
    });
    // 2) Vorab-Prüfung ohne Seitenaufruf: freie Fahrzeuge je Typ (ganzer Fuhrpark)
    updateUnmanned(apiVehicles);
    const freeByType = {}; FREE_BY_TYPE = freeByType;
    const crewless = {}, blocked = {};
    apiVehicles.forEach((v) => {
      if (!(v.fms_real === 1 || v.fms_real === 2) || isReserved(v.id)) return;
      if (!unmanned.has(v.id)) freeByType[v.vehicle_type] = (freeByType[v.vehicle_type] || 0) + 1;
      else if (noCrew.has(v.id)) crewless[v.vehicle_type] = (crewless[v.vehicle_type] || 0) + 1;
      else blocked[v.vehicle_type] = (blocked[v.vehicle_type] || 0) + 1;
    });
    const freeFor = (k) => vehForKey(k).reduce((s2, t) => s2 + (freeByType[t] || 0), 0);
    const whyNot = (k) => { const c = vehForKey(k).reduce((s2, t) => s2 + (crewless[t] || 0), 0), b = vehForKey(k).reduce((s2, t) => s2 + (blocked[t] || 0), 0); return (c ? ` (${c} steht ohne Personal)` : '') + (b ? ` (${b} zu wenig/falsch ausgebildetes Personal)` : ''); };
    const quickCheck = (m) => {
      const mt = GD.missionTypes[String(m.mtid)]; if (!mt) return null;
      const req = mt.requirements || {}, ch = mt.chances || {};
      const lack = []; lack.keys = {};
      for (const [k, n] of Object.entries(req)) {
        if (SPECIAL.has(k) || typeof n !== 'number') continue;
        if (k in ch && (+ch[k] || 0) < S.optionaleAb) continue;
        if (freeFor(k) < n) { lack.push(`${n - freeFor(k)}× ${keyLabel(k)}${whyNot(k)}`); lack.keys[k] = n - freeFor(k); }
      }
      const pat = +m.patients_count || 0;
      if (pat && freeFor('ambulances') < pat) { lack.push(`${pat - freeFor('ambulances')}× RTW`); lack.keys.ambulances = pat - freeFor('ambulances'); }
      MACH.set(m.id, lack.length === 0);
      return lack;
    };
    const alliance = S.verbandFR && !onlyIds && !S.altModus ? missions.filter((m) => m.user_id !== GD.userId && !isEv(m) && !frDone.has(m.id) && !inv[m.id] && !(frRetry.get(m.id) > Date.now())) : [];
    let handled = 0, sent = 0, skipped = 0, extraLoads = 0, quickSkipped = 0;

    // Verbands-Event: zuerst zu jedem neuen Event-Einsatz schnell EIN passendes Fahrzeug (First Responder) – damit wir dabei sind,
    // auch wenn der Einsatz sofort von anderen abgeschlossen wird. Aufgefüllt wird danach in der normalen Reihenfolge.
    if (S.eventModus && !onlyIds) {
      let evFr = 0;
      for (const m of own.filter((x) => isEv(x) && !bound(x) && !frDone.has(m2key(x)) && !(recentlySent.get(x.id) && Date.now() - recentlySent.get(x.id).t < 45000))) {
        if (!running || evFr >= 15) break;
        frDone.add(m2key(m));
        let page; try { page = parseMissionPage(await getText('/missions/' + m.id)); } catch (e) { continue; }
        if (!page.fields.length) continue;
        const { needs, water: w, foam: f, pump: pu } = computeNeeds(m, page, []);
        const { chosen } = select(page, needs, w, f, pu);
        const HELI = new Set(['lift', 'police_helicopters', 'rth', 'coastal_helicopter'].flatMap((k) => vehForKey(k)));
        const pick = chosen.map((id) => page.vehicles.find((x) => x.id === id)).filter((x) => x && !x.tractive && !HELI.has(x.type)).sort((a, b) => a.dist - b.dist)[0]; // kein Hubschrauber als Event-First-Responder
        if (!pick) continue;
        if (await alarm(m, page, [pick.id])) { evFr++; sent++; reserved.set(pick.id, Date.now() + 180000); sentAt.set(pick.id, Date.now()); recentlySent.set(m.id, { t: Date.now(), vehicles: [{ id: pick.id, type: pick.type }] }); rep('fr'); log(`Event · ${m.caption}: ${S.testmodus ? 'würde ' : ''}schicke zuerst ${tname(pick.type)} (${pick.dist.toFixed(1)} km) – Rest folgt`, 'fr'); }
      }
    }
    const engbNow = {};
    let evFill = 0;
    for (const m of own) {
      if (!running) return;
      const alt = isAlt(m), ev = isEv(m) || alt;
      if (S.altModus && !alt) continue; // Alteinsatz-Modus (auch mitten in einer laufenden Runde eingeschaltet): nur Alteinsätze
      if (ev && !alt && ++evFill > 20) continue; // je Runde höchstens 20 Event-Einsätze auffüllen – eigene Einsätze dürfen nicht warten
      farMid = !ev && farClean(m) ? m.id : 0;
      // Gefangene: das Spiel meldet keinen Sprechwunsch mehr – Polizeifahrzeuge vor Ort direkt in die Zellen schicken
      if (S.transporte && /Gefangene sollen abtransportiert/i.test(m.missing_text || '')) {
        const pv = (inv[m.id] || []).filter((x) => x.fms === 4 && (REQ.police_cars.includes(x.type) || [52, 50, 35, 51, 94].includes(x.type)));
        pv.slice(0, Math.max(2, (+m.prisoners_count || 1) + 1)).forEach((x) => { if (!qSpeech.has(x.id)) qSpeech.set(x.id, { id: x.id, caption: tname(x.type) + ' (' + m.caption + ')', fms_real: 4 }); });
      }
      if (S.maxEinsaetzeProRunde && handled >= S.maxEinsaetzeProRunde) break;
      if (m.mtid != null && ignT.has(+m.mtid)) continue;
      if (S.verbandTeilen && S.teilenSW && m.sw && !shared[m.id]) await shareMission(m, 'sw', {}); // geplante Einsätze grundsätzlich freigeben
      if (m.sw && S.swRueckmeldung && !swNote[m.id] && shared[m.id]) { // nur im Einsatz, nicht im Verbandschat
        swNote[m.id] = Date.now(); lsSet('lssbot_sw_note', swNote);
        const mins = Math.round((+S.swVorlaufS || 1800) / 60);
        if (S.swFrueh) await postReply(m, pickText(['Meine Fahrzeuge sind rechtzeitig vor Beginn vor Ort.', 'Ich schicke meine Fahrzeuge so, dass sie vor Beginn da sind.', 'Meine Kräfte kommen rechtzeitig vor Start.']), false);
        else await postReply(m, pickText([`Meine Fahrzeuge kommen ca. ${mins} Min. vor Beginn.`, `Ich schicke meine Fahrzeuge etwa ${mins} Min. vorher.`, `Meine Kräfte rücken ca. ${mins} Min. vor Start an.`, `Komme mit meinen Fahrzeugen rund ${mins} Min. vor Beginn.`, `Meine Einheiten sind ca. ${mins} Min. vor Beginn vor Ort.`]), false);
      }
      if (m.sw && (+m.sw_start_in || 0) > (S.swFrueh ? Math.max(+S.swVorlaufS || 0, (+S.swMaxVorlaufMin || 120) * 60) : S.swVorlaufS)) continue;
      const rs = recentlySent.get(m.id);
      if (rs && Date.now() - rs.t < 45000) continue; // gerade erst alarmiert – Spiel-Daten abwarten
      const isNew = !bound(m) && !(+m.vehicle_state > 0);
      if (isNew && !ev && S.nurKomplett && !isShared(m.id) && !(S.coinFinish && (+m.average_credits || 0) >= S.coinMinCredits)) { // freigegebene: immer 1 eigenes Fahrzeug, kurz vor Ablauf auffüllen
        const lack = quickCheck(m);
        // Massenanfall (viele Patienten, nur RTW reichen nicht auf einmal): trotzdem starten, die RTW kommen in Wellen –
        // sonst bleibt er ewig liegen (unter 5.000 Credits darf er auch nicht geteilt werden)
        const massRD = lack && lack.length && (+m.patients_count || 0) >= 10 && Object.keys(lack.keys).every((k) => k === 'ambulances') && freeFor('ambulances') >= Math.min(20, Math.ceil((+m.patients_count || 0) / 2));
        if (massRD) massMid.add(m.id);
        if (massRD && skipSeen.get('mass' + m.id) !== 1) { skipSeen.set('mass' + m.id, 1); log(`${m.caption}: Massenanfall mit ${m.patients_count} Patienten – starte mit ${freeFor('ambulances')} freien RTW, Rest folgt in Wellen`, 'info'); }
        if (lack && lack.length && !massRD) {
          skipped++; quickSkipped++;
          const t = lack.join(', ');
          noteReason(m, 'nicht frei: ' + t); if (skipSeen.get('log' + m.id) !== t) { skipSeen.set('log' + m.id, t); log(`${m.caption}: übersprungen – im ganzen Fuhrpark nicht frei: ${t}`, 'warn'); }
          // selbst nicht machbar: im Verband freigeben, damit andere ihn übernehmen können (Regeln wie sonst auch)
          if (S.verbandTeilen && !shared[m.id] && Date.now() - apiFetchedAt < 60000) { // nur mit frischer Fahrzeugliste – sonst würden machbare Einsätze freigegeben
            if (!waitSince[m.id]) waitSince[m.id] = Date.now();
            if ((Date.now() - waitSince[m.id]) / 60e3 >= Math.max(2, +S.teilenNachMin || 0)) { const why = shareAllowed(m, lack.keys); if (why) await shareMission(m, why, lack.keys); }
          }
          continue;
        }
      }
      if (shared[m.id] === 2 && !endRecheck.has(m.id)) { // Freigabe ohne Endzeit? Vielleicht ging unsere Endzeit verloren – in der Rückmeldung nachsehen
        endRecheck.add(m.id);
        const end = ownEndFromPage(P(await getText('/missions/' + m.id)));
        if (end > Date.now()) { shared[m.id] = end; if (!sharedCap[m.id]) { sharedCap[m.id] = { c: m.caption, cr: +((GD.missionTypes[String(m.mtid)] || {}).average_credits) || 0, cl: closerOf(m) }; lsSet('lssbot_shared_cap', sharedCap); } lsSet('lssbot_shared', shared); log(`${m.caption}: Freigabe wiedergefunden – ${closerOf(m)} erst ab ${new Date(end).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`, 'fr'); }
      }
      const mHtml = await getText('/missions/' + m.id);
      const page = parseMissionPage(mHtml);
      if (!page.fields.length) continue;
      handled++;
      // Freigabe von einem ANDEREN Gerät/Browser? Die eigene Rückmeldung „ELW ab HH:MM Uhr“ steht im Einsatz – dann gilt die Schlussfahrzeug-Regel auch hier
      if (!(shared[m.id] > Date.now()) && GD.userName && mHtml.includes(GD.userName) && /(ELW|FüKw|FüKW)\s+ab\s+\d{1,2}:\d{2}\s*Uhr/i.test(mHtml)) {
        const end = ownEndFromPage(P(mHtml));
        if (end > Date.now()) {
          shared[m.id] = end; lsSet('lssbot_shared', shared);
          if (!sharedCap[m.id]) { sharedCap[m.id] = { c: m.caption, cr: +((GD.missionTypes[String(m.mtid)] || {}).average_credits) || 0, cl: closerOf(m) }; lsSet('lssbot_shared_cap', sharedCap); }
          log(`${m.caption}: Freigabe aus der Rückmeldung erkannt (anderes Gerät?) – ${closerOf(m)} erst ab ${new Date(end).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr`, 'fr');
          const lead = await leadBackLinks(P(mHtml)); // schon zu früh unterwegs/vor Ort? sofort zurück
          if (lead.length && !S.testmodus) { for (const h of lead) await act(h); log(`${m.caption}: ${lead.length} Schlussfahrzeug(e) vor der Endzeit zurückgeholt`, 'ok'); }
        }
      }
      if (page.release && S.gefangeneEntlassen) {
        log(`${m.caption}: Gefangene entlassen${S.testmodus ? ' (Test)' : ''}`);
        await post(`/missions/${m.id}/gefangene/entlassen`, [['_method', 'post'], ['authenticity_token', csrf()]]);
      }
      if (!alt && await tryFinishWithCoins(m, page)) continue;
      const { needs, water: w, foam: f, pump: pu } = computeNeeds(m, page, inv[m.id] || []);
      if (ev && !alt) { // Event: eigene Einsätze nicht aushungern – Wasser-Sonderfahrzeuge begrenzen, Führungsfahrzeuge nur, wenn genug frei bleiben
        ['boats', 'water_rescue', 'diver_units'].forEach((k) => { if (!needs[k]) return; const have = (inv[m.id] || []).filter((x) => vehForKey(k).includes(x.type)).length; needs[k] = Math.min(needs[k], Math.max(0, 2 - have)); if (!needs[k]) delete needs[k]; }); // höchstens 2 je Art insgesamt
        ['battalion_chief_vehicles', 'mobile_command_vehicles', 'fukw'].forEach((k) => { if (needs[k] && freeFor(k) < 10) delete needs[k]; });
        ['lift', 'police_helicopters', 'rth', 'coastal_helicopter'].forEach((k) => { if (needs[k] && freeFor(k) < 4) delete needs[k]; }); // Hubschrauber sind knapp: nur, wenn genug für eigene Einsätze frei bleiben
      }
      const openShared = isOpenShared(m.id);
      if (openShared) CLOSE_KEYS.forEach((k) => delete needs[k]); // Schlussfahrzeug erst nach Ablauf der Zeit
      // bis kurz vor Ablauf nur wenige eigene Fahrzeuge (Verband füllt), danach das Fehlende selbst nachschicken
      const limitShared = openShared && shared[m.id] - Date.now() > (+S.teilenAuffuellenMin || 0) * 60e3;
      if (openShared && !limitShared && !fillLogged.has(m.id)) { fillLogged.add(m.id); log(`${m.caption}: Freigabe endet in ${Math.max(0, Math.round((shared[m.id] - Date.now()) / 60e3))} Min. – schicke Fehlendes selbst (ELW/FüKw erst nach Ablauf)`, 'fr'); }
      if (!Object.keys(needs).length && w <= 0 && f <= 0 && pu <= 0) continue;
      // vor der Endzeit gar keine Führungsfahrzeuge auswählen – auch nicht als Personal-, Wasser- oder Pumpenträger (ELW 2 hat 6 Plätze)
      const selPage = openShared ? Object.assign({}, page, { vehicles: page.vehicles.filter((x) => !isLeadType(x.type)) }) : page;
      let { chosen, missing } = select(selPage, needs, w, f, pu);
      if (limitShared) { const room = shareRoom(inv[m.id]); chosen = shareCap(chosen, room, page); }
      if (Object.keys(missing).length && S.nachladen && extraLoads < 12 && Object.keys(missing).some((k) => vehForKey(k).some((t) => (freeByType[t] || 0) > 0)) && await loadMoreVehicles(m.id, page)) { // nur nachladen, wenn es das Fehlende irgendwo frei gibt
        extraLoads++;
        ({ chosen, missing } = select(openShared ? Object.assign({}, page, { vehicles: page.vehicles.filter((x) => !isLeadType(x.type)) }) : page, needs, w, f, pu));
        if (limitShared) { const room = shareRoom(inv[m.id]); chosen = shareCap(chosen, room, page); } // freigegeben: auch nach dem Nachladen kein Schlussfahrzeug vor Ablauf
      }
      if (m.sw) {
        const si = +m.sw_start_in || 0;
        // Rückmeldung im Einsatz: was zum Beginn noch fehlt (das, was wir selbst gar nicht stellen können)
        if (S.swFehltMeldung && si > 0 && si <= 3600 && isShared(m.id) && !swMissNote[m.id]) {
          const need = needText(chatNeeds(missing), false);
          if (need) {
            swMissNote[m.id] = Date.now(); Object.keys(swMissNote).forEach((k) => { if (swMissNote[k] < Date.now() - 2 * 864e5) delete swMissNote[k]; }); lsSet('lssbot_sw_miss', swMissNote);
            const st = new Date(Date.now() + si * 1000).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
            await postReply(m, pickText([`Zum Beginn um ${st} fehlt noch: ${need} – kann jemand?`, `Für ${st} Uhr fehlt noch ${need}. Hat jemand was frei?`, `Bis ${st} brauchen wir noch ${need}.`]), false, need);
            log(`${m.caption}: Rückmeldung im Einsatz – zum Beginn ${st} fehlt noch ${need}`, 'fr');
          }
        }
        // vor dem normalen Vorlauf: nur Fahrzeuge, die jetzt losmüssen, um rechtzeitig da zu sein (ganze Wache zusammen, wegen Anhänger/Zugfahrzeug)
        if (S.swFrueh && si > (+S.swVorlaufS || 0)) {
          const KM_S = kmSec(), buf = (+S.swPufferMin || 10) * 60;
          const vOf = (id) => page.vehicles.find((x) => x.id === id);
          const dueB = new Set(chosen.map(vOf).filter((v) => v && v.dist * KM_S + buf >= si).map((v) => v.building || v.id));
          const due = chosen.filter((id) => { const v = vOf(id); return v && dueB.has(v.building || v.id); });
          if (!due.length) continue;
          log(`${m.caption}: geplanter Einsatz beginnt in ${Math.round(si / 60)} Min. – schicke weit entfernte Fahrzeuge schon jetzt (${due.map((id) => tname(vOf(id).type)).join(', ')})`, 'ok');
          chosen = due; missing = {}; // der Rest kommt später, noch kein Engpass zählen
        }
      }
      const mtxt = missTxt(missing);
      if (mtxt) {
        { const nb = (inv[m.id] || []).length; if (nb) Object.keys(missing).forEach((k) => { engbNow[k] = (engbNow[k] || 0) + nb; }); } // Fahrzeuge, die hier auf genau das warten
        // jeder Einsatz zählt jedes fehlende Fahrzeug höchstens einmal
        const counted = engCounted.get(m.id) || new Set();
        let changed = false;
        const mcr = +((GD.missionTypes[String(m.mtid)] || {}).average_credits) || 0;
        Object.keys(missing).forEach((k) => {
          if (counted.has(k)) return;
          counted.add(k); ENG[k] = (ENG[k] || 0) + 1; ENGC[k] = (ENGC[k] || 0) + mcr; changed = true;
          if (m.latitude) {
            const p = (ENGPOS[k] = ENGPOS[k] || { la: 0, lo: 0, n: 0 }); p.la += +m.latitude; p.lo += +m.longitude; p.n++;
            const L = (ENGPTS[k] = ENGPTS[k] || []); L.push([+(+m.latitude).toFixed(4), +(+m.longitude).toFixed(4), Math.round(mcr) || 1, Math.round(Date.now() / 60000)]); if (L.length > 80) L.splice(0, L.length - 80);
          }
        });
        engCounted.set(m.id, counted); if (changed) saveEngCounted();
        if (changed) { saveEng(); renderEng(); }
      }
      // Freigabe abgelaufen, es fehlt noch etwas, das wir selbst nicht stellen können: einmal im Verbandschat fragen
      if (!mtxt) remindSeen.delete(m.id); else if (!remindSeen.has(m.id)) remindSeen.set(m.id, Date.now());
      const remindReady = mtxt && Date.now() - (remindSeen.get(m.id) || Date.now()) >= 90e3; // nicht sofort: erst sehen, ob Verband/Anfahrt es noch füllt
      if (!m.sw && remindReady && S.teilenErinnerung && shared[m.id] > 1 && Date.now() >= shared[m.id] && !endRemind[m.id] && (+m.average_credits || 0) >= (+S.chatMinCredits || 0) && chatOk() && !chatSkip(m)) {
        endRemind[m.id] = Date.now(); lsSet('lssbot_end_remind', endRemind);
        const need = needText(chatNeeds(missing), false);
        if (need) trackReq(m, need);
        if (need) await postReply(m, pickText([`Fehlt noch ${need} – kann jemand?`, `Hier fehlt noch ${need}. Hat jemand was frei?`, `Wer kann noch ${need} schicken?`, `Noch offen: ${need} – wäre super, wenn jemand aushilft.`, `${need} fehlt noch, danke an alle, die helfen können!`, `Bräuchte noch ${need}, kann jemand unterstützen?`]), true, need);
      }
      if (m.sw && remindReady && S.swErinnerung && !swRemind[m.id] && (+m.sw_start_in || 0) <= (+S.swVorlaufS || 1800) && (+m.sw_start_in || 0) > 0 && chatOk() && !chatSkip(m)) {
        swRemind[m.id] = Date.now(); lsSet('lssbot_sw_remind', swRemind);
        const st = new Date(Date.now() + (+m.sw_start_in || 0) * 1000).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
        const need = needText(chatNeeds(missing), false);
        if (need) trackReq(m, need);
        if (need) await postReply(m, pickText([`Start um ${st} Uhr, es fehlt noch ${need} – kann jemand etwas schicken?`, `Um ${st} geht's los, noch offen: ${need}. Hat jemand was frei?`, `Für ${st} Uhr fehlt noch ${need}. Wer kann helfen?`, `Beginn ${st}: bräuchte noch ${need}, danke!`, `Noch ${need} für ${st} Uhr gesucht – kann jemand?`]), true, need);
      }
      const started = (inv[m.id] || []).length > 0 || +m.vehicle_state > 0;
      const nothingSent = !!mtxt; // es bleibt etwas offen, das der Bot nicht selbst stellen kann (auch bei laufenden Einsätzen)
      if (nothingSent) { if (!waitSince[m.id]) waitSince[m.id] = Date.now(); } else delete waitSince[m.id];
      if (!ev && S.verbandTeilen && nothingSent && !shared[m.id] && (Date.now() - waitSince[m.id]) / 60e3 >= Math.max(2, +S.teilenNachMin || 0)) {
        const why = shareAllowed(m, missing);
        if (why && await shareMission(m, why, missing) && why !== 'sw') {
          delete gaveUp[m.id]; lsSet('lssbot_gaveup', gaveUp);
          const room = shareRoom(inv[m.id]);
          chosen = shareCap(chosen, room, page);
          if (chosen.length) {
            log(`${m.caption}: freigegeben – schicke ${chosen.length} eigene Fahrzeuge (kein ELW/FüKw vor Ablauf)`, 'ok');
            if (await alarm(m, page, chosen)) { sent += chosen.length; rep('alarme'); rep('fahrzeuge', chosen.length); chosen.forEach((id) => { reserved.set(id, Date.now() + 180000); sentAt.set(id, Date.now()); }); }
          }
          continue;
        }
      }
      if (!ev && mtxt && !started && gaveUp[m.id] > Date.now()) continue; // aufgegeben: erst wieder, wenn alles frei ist (nurKomplett) bzw. nach 6 Std.
      if (mtxt && !massMid.has(m.id) && (+m.patients_count || 0) >= 10 && Object.keys(missing || {}).length && Object.keys(missing || {}).every((k) => ['ambulances', 'nef', 'rth', 'ktw', 'lna', 'orgl', 'itw'].includes(k)) && freeFor('ambulances') >= Math.min(20, Math.ceil((+m.patients_count || 0) / 2))) {
        massMid.add(m.id); log(`${m.caption}: Massenanfall mit ${m.patients_count} Patienten – starte mit dem, was frei ist, Rest (${mtxt}) folgt in Wellen`, 'info');
      }
      if (!ev && mtxt && S.nurKomplett && !started && !isShared(m.id) && !m.sw && !massMid.has(m.id)) { // Sicherheitswachen: lieber mit dem schicken, was da ist – sie beginnen zu einer festen Zeit
        skipped++;
        skipTimes.push(Date.now()); while (skipTimes.length && skipTimes[0] < Date.now() - 600e3) skipTimes.shift();
        if (skipTimes.length >= 15 && Date.now() - lastSkipNotify > 3600e3) { lastSkipNotify = Date.now(); const top = Object.entries(ENG).filter(([, n]) => n > 0).sort((a, b) => engValue(b[0]) - engValue(a[0])).slice(0, 3).map(([k]) => keyLabel(k)).join(', '); notify('⚠️ Fahrzeuge knapp', `In 10 Minuten ${skipTimes.length} Einsätze übersprungen. Fehlt vor allem: ${top}`); }
        noteReason(m, 'fehlt in der Nähe: ' + mtxt); if (skipSeen.get('log' + m.id) !== mtxt) { skipSeen.set('log' + m.id, mtxt); log(`${m.caption}: übersprungen – fehlt ${mtxt}`, 'warn'); STAT.skipped++; }
        continue;
      }
      const RD_KEYS = new Set(['ambulances', 'nef', 'rth', 'ktw', 'ktw_b', 'patient_transport', 'naw', 'itw']);
      if (!ev && mtxt && S.nurKomplett && started && !openShared && !m.sw && chosen.length && Object.keys(missing).some((k) => !RD_KEYS.has(k) && !BASIC_KEYS.has(k) && k !== 'police_service_group_leader') && !(shared[m.id] > 1)) { // nur bei echten Sonderfahrzeug-Lücken (THW, Pumpen …) warten
        // läuft schon, aber es fehlt etwas, das gerade nirgends frei ist: keine halben Nachalarmierungen, die dann nur hängen
        noteReason(m, 'läuft, wartet auf: ' + mtxt); if (skipSeen.get('half' + m.id) !== mtxt) { skipSeen.set('half' + m.id, mtxt); log(`${m.caption}: warte mit Nachalarmierung – fehlt ${mtxt}`, 'warn'); }
        chosen = [];
      }
      if (chosen.length) {
        const cnt = {}; chosen.forEach((id) => { const v = page.vehicles.find((x) => x.id === id); const n = tname(v.type) + (v.extra ? ` (${Math.round(v.dist)} km)` : ''); cnt[n] = (cnt[n] || 0) + 1; });
        log(`${m.caption}: ${S.testmodus ? 'würde alarmieren' : 'alarmiert'} ${Object.entries(cnt).map(([n, c]) => c + '× ' + n).join(', ')}`, 'ok');
        if (await alarm(m, page, chosen)) {
          sent += chosen.length; STAT.alarms++; STAT.vehicles += chosen.length; rep('alarme'); rep('fahrzeuge', chosen.length);
          const vs = chosen.map((id) => ({ id, type: page.vehicles.find((x) => x.id === id).type }));
          const prev = recentlySent.get(m.id);
          recentlySent.set(m.id, { t: Date.now(), vehicles: (prev && Date.now() - prev.t < 300000 ? prev.vehicles : []).concat(vs) });
          chosen.forEach((id) => { reserved.set(id, Date.now() + 180000); sentAt.set(id, Date.now()); });
        }
      }
      if (mtxt && chosen.length) log(`${m.caption}: ${started ? 'nachalarmiert, es fehlt noch' : 'nicht verfügbar'} – ${mtxt}`, 'warn');
      else if (mtxt && started && skipSeen.get('log' + m.id) !== mtxt) { noteReason(m, 'läuft, fehlt noch: ' + mtxt); skipSeen.set('log' + m.id, mtxt); log(`${m.caption}: fehlt noch ${mtxt} – nichts frei`, 'warn'); }
      // Hängt der Einsatz? Läuft, es fehlt etwas und nichts davon ist frei
      if (started && mtxt && !chosen.length) {
        if (!stuck[m.id]) { stuck[m.id] = Date.now(); lsSet('lssbot_stuck', stuck); }
        const mins = (Date.now() - stuck[m.id]) / 60e3;
        const shareable = S.verbandTeilen && !shared[m.id] && shareAllowed(m, missing);
        if (!ev && S.abziehen && mins >= Math.max(10, +S.abziehenMin || 30) && !(+m.patients_count > 0) && !m.sw && !isShared(m.id) && !shareable) await recallMission(m, mtxt, mins); // freigegebene/freigebbare nicht abziehen
      } else if (stuck[m.id]) { delete stuck[m.id]; lsSet('lssbot_stuck', stuck); }
    }
    Object.keys(stuck).forEach((id) => { if (!missions.some((x) => x.id === +id)) delete stuck[id]; });
    Object.keys(gaveUp).forEach((id) => { if (gaveUp[id] < Date.now()) delete gaveUp[id]; });
    // Freigaben erst vergessen, wenn der Einsatz mehrere Runden lang fehlt (eine leere/kaputte Einsatzliste darf die Endzeiten nicht löschen –
    // sonst wird später neu „freigegeben“, die Endzeit geht verloren und der ELW fährt zu früh)
    if (missions.length > 5) {
      const alive2 = new Set(missions.map((x) => x.id)); let chS = false;
      Object.keys(shared).forEach((id) => {
        if (alive2.has(+id)) { shareGone.delete(id); return; }
        const n = (shareGone.get(id) || 0) + 1; shareGone.set(id, n);
        if (n >= 3) { delete shared[id]; delete sharedCap[id]; shareGone.delete(id); chS = true; }
      });
      if (chS) { lsSet('lssbot_shared', shared); lsSet('lssbot_shared_cap', sharedCap); }
    }
    [chatPosted, urgent].forEach((o, i) => { let ch = false; Object.keys(o).forEach((id) => { if (!missions.some((x) => x.id === +id)) { delete o[id]; ch = true; } }); if (ch) lsSet(i ? 'lssbot_urgent' : 'lssbot_chat_posted', o); });
    Object.keys(waitSince).forEach((id) => { if (!missions.some((x) => x.id === +id)) delete waitSince[id]; });

    // Verband: genau ein First Responder
    const frTypes = new Set(ids(S.frTypen));
    const RD_TYPES = new Set([28, 29, 31, 38, 58, 73, 74, 97, 157, 193]);
    const frLeadType = (t) => /ELW|^FüKw|^FüKW|FüKomKW|FmKW|Einsatzleitung/i.test(tname(t) || '');
    RD_TYPES.forEach((t) => frTypes.delete(t)); // Rettungsdienst (RTW, NEF, RTH, KTW, GRTW, NAW, ITW) nie als First Responder zum Verband
    farMid = 0; // nur für eigene Einsätze außerhalb
    if (!onlyIds) { Object.keys(ENGB).forEach((k) => delete ENGB[k]); Object.assign(ENGB, engbNow); }
    for (const m of alliance) {
      if (!running) return;
      const cr = m.average_credits == null ? Infinity : +m.average_credits;
      if (cr < S.verbandMinCredits) { frDone.add(m.id); continue; }
      const page = parseMissionPage(await getText('/missions/' + m.id));
      if (!page.fields.length) { frDone.add(m.id); continue; }
      const ign = new Set(ids(S.ignorierteFahrzeuge));
      const frMax = S.frMaxKm > 0 ? S.frMaxKm : Infinity;
      // Muss nicht zuerst da sein – nur ankommen, bevor der Einsatz endet.
      // Läuft der Einsatz-Timer schon, zählt die Restzeit; sonst gilt die km-Grenze.
      const KM_S = kmSec(); // Sekunden Fahrzeit je km (inkl. Ausrücken) – aus echten Fahrten gelernt
      const rem = (+m.date_end || 0) - (+m.date_now || Date.now() / 1000);
      const timer = rem > 0;
      const reach = timer ? Math.min(Math.max(0, (rem - 90) / KM_S), Math.max(frMax, 50)) : frMax;
      // bevorzugt die First-Responder-Typen, sonst jedes andere Fahrzeug – nur kein ELW/FüKw (Schlussfahrzeug), kein Anhänger, kein Rettungsdienst
      const frOk = (x) => frTypes.has(x.type) || (S.frAlleTypen !== false && !RD_TYPES.has(x.type) && !frLeadType(x.type) && !(GD.vehicleTypes[String(x.type)] || {}).isTrailer);
      const frBase = (x) => frOk(x) && !CLOSE_TYPES.has(x.type) && !frLeadType(x.type) && !x.tractive && !ign.has(x.id) && !isReserved(x.id);
      const inReach = page.vehicles.filter((x) => frBase(x) && x.dist <= Math.min(reach, maxDistFor(x.type)));
      const v = inReach.find((x) => frTypes.has(x.type)) || inReach.slice().sort((p, q) => p.dist - q.dist)[0];
      if (!v) {
        // ehrlicher Grund: Umkreis-Grenze oder wirklich zu wenig Zeit?
        const elig = page.vehicles.filter(frBase);
        const inRange = elig.filter((x) => x.dist <= Math.min(frMax, maxDistFor(x.type)));
        const lim = Math.round(Math.min(frMax, +S.maxEntfernungKm || frMax));
        let why;
        if (!elig.length) why = 'kein passendes Fahrzeug frei';
        else if (!inRange.length) why = `kein freies Fahrzeug im Umkreis von ${lim} km (nächstes ${Math.round(Math.min(...elig.map((x) => x.dist)))} km)`;
        else { const n = Math.min(...inRange.map((x) => x.dist)); why = `endet in ${Math.round(rem / 60)} Min. – nächstes Fahrzeug ${n.toFixed(1)} km entfernt (~${Math.round(n * KM_S / 60)} Min.), schafft es nicht rechtzeitig`; }
        frRetry.set(m.id, Date.now() + 5 * 60e3); // später nochmal: vielleicht ist dann etwas frei
        if (skipSeen.get('fr' + m.id) !== why.replace(/\d+/g, '#')) { skipSeen.set('fr' + m.id, why.replace(/\d+/g, '#')); log(`Verband · ${m.caption}: ${why}`, 'warn'); }
        continue;
      }
      frDone.add(m.id); frRetry.delete(m.id);
      log(`Verband · ${m.caption}: ${S.testmodus ? 'würde ' : ''}schicke ${tname(v.type)} (${v.dist.toFixed(1)} km, ~${Math.max(1, Math.round(v.dist * KM_S / 60))} Min.${timer ? `, endet in ${Math.round(rem / 60)} Min.` : ''})`, 'fr');
      if (await alarm(m, page, [v.id])) { sent++; STAT.fr++; reserved.set(v.id, Date.now() + 180000); sentAt.set(v.id, Date.now()); rep('fr'); }
    }

    // Verband: Lückenfüller – geteilten Einsätzen anderer fehlen nur noch 1–2 Fahrzeuge → genau die schicken
    if (S.verbandFR && S.lueckenFueller !== false && !onlyIds && !S.altModus) {
      const KM_S = kmSec(), frMax = S.frMaxKm > 0 ? S.frMaxKm : Infinity, mx = Math.max(1, +S.lueckeMax || 2);
      const cand = missions.filter((m) => m.user_id !== GD.userId && !isEv(m) && !m.sw && m.missing_text && !(lueckeAt.get(m.id) > Date.now()) && (m.average_credits == null || +m.average_credits >= (+S.verbandMinCredits || 0)))
        .map((m) => { let t = m.missing_text || ''; let extra = false; try { const j = JSON.parse(t); extra = !!(j && Object.keys(j).some((k) => k !== 'vehicles' && j[k])); t = j && j.vehicles != null ? j.vehicles : ''; } catch (e) { t = t.replace(/^[^:]*:/, ''); }
          const n = String(t).split(',').map((x) => x.trim()).filter(Boolean).reduce((s2, x) => s2 + (+((x.match(/^(\d+)/) || [])[1]) || 1), 0); return { m, n, extra }; })
        .filter((x) => x.n > 0 && x.n <= mx && !x.extra)
        .sort((a, b) => (+b.m.average_credits || 0) - (+a.m.average_credits || 0));
      let nL = 0;
      for (const { m } of cand) {
        if (!running || nL >= 3) break;
        lueckeAt.set(m.id, Date.now() + 10 * 60e3);
        const html = await getText('/missions/' + m.id); const page = parseMissionPage(html);
        if (!page.fields.length) continue;
        const { needs, water: w, foam: f, pump: pu } = computeNeeds(m, page, inv[m.id] || []);
        const endT = closerTimeOf(html);
        const beforeEnd = !(endT && Date.now() >= endT);
        if (beforeEnd) CLOSE_KEYS.forEach((k) => delete needs[k]); // Schlussfahrzeug erst nach der angekündigten Endzeit
        if (!Object.keys(needs).length && w <= 0 && f <= 0 && pu <= 0) continue;
        const { chosen, missing } = select(beforeEnd ? Object.assign({}, page, { vehicles: page.vehicles.filter((x) => !isLeadType(x.type)) }) : page, needs, w, f, pu);
        if (!chosen.length || Object.keys(missing).length) continue; // nur wenn wir die Lücke ganz schließen
        const rem = (+m.date_end || 0) - (+m.date_now || Date.now() / 1000);
        const reach = rem > 0 ? Math.min(Math.max(0, (rem - 90) / KM_S), Math.max(frMax, 50)) : frMax;
        const vs = chosen.map((id) => page.vehicles.find((x) => x.id === id)).filter(Boolean);
        const far = vs.filter((x) => x.dist > reach);
        if (far.length) { log(`Verband · ${m.caption}: Lücke (${vs.map((x) => tname(x.type)).join(', ')}) – zu weit (${Math.round(Math.max(...far.map((x) => x.dist)))} km)`, 'warn'); continue; }
        log(`Verband · ${m.caption}: Lückenfüller ${S.testmodus ? 'würde ' : ''}schicke ${vs.map((x) => `${tname(x.type)} (${x.dist.toFixed(1)} km)`).join(', ')}`, 'fr');
        if (await alarm(m, page, chosen)) { nL++; sent++; rep('luecken'); chosen.forEach((id) => { reserved.set(id, Date.now() + 180000); sentAt.set(id, Date.now()); }); }
      }
      [...lueckeAt.keys()].forEach((id) => { if (!missions.some((x) => x.id === id)) lueckeAt.delete(id); });
    }

    // Verband: Pumpen-Hilfe – freie Schmutzwasserpumpen (Anh SwPu) zu Verbandseinsätzen, denen Pumpen fehlen
    if (S.verbandFR && S.verbandPumpen !== false && !onlyIds && !S.altModus && (freeByType[101] || 0) > 0) {
      const PUMP_T = new Set([101]), TOW_T = new Set([100, 123]);
      const KM_S = kmSec(), frMax = S.frMaxKm > 0 ? S.frMaxKm : Infinity;
      const mtxtOf = (m) => { let t = m.missing_text || ''; try { const j = JSON.parse(t); t = Object.values(j || {}).filter(Boolean).join(' '); } catch (e) {} return String(t); };
      const cand = missions.filter((m) => m.user_id !== GD.userId && !m.sw && !(pumpAt.get(m.id) > Date.now()) && /Schmutzwasserpumpe|Pumpenleistung/i.test(mtxtOf(m)))
        .sort((a, b) => (+b.average_credits || 0) - (+a.average_credits || 0));
      let nP = 0;
      for (const m of cand) {
        if (!running || nP >= 3 || !(freeByType[101] > 0)) break;
        pumpAt.set(m.id, Date.now() + 15 * 60e3);
        const page = parseMissionPage(await getText('/missions/' + m.id));
        if (!page.fields.length) continue;
        const { needs, pump: pu } = computeNeeds(m, page, inv[m.id] || []);
        const pNeeds = {}; Object.entries(needs).forEach(([k, n]) => { if (n > 0 && vehForKey(k).some((t) => PUMP_T.has(+t))) pNeeds[k] = n; });
        if (!Object.keys(pNeeds).length && !(pu > 0)) continue;
        const fpage = Object.assign({}, page, { vehicles: page.vehicles.filter((v) => PUMP_T.has(+v.type) || TOW_T.has(+v.type)) });
        const { chosen } = select(fpage, pNeeds, 0, 0, pu > 0 ? pu : 0);
        const vs = chosen.map((id) => fpage.vehicles.find((x) => x.id === id)).filter(Boolean);
        if (!vs.some((v) => PUMP_T.has(+v.type))) continue;
        const rem = (+m.date_end || 0) - (+m.date_now || Date.now() / 1000);
        const reach = rem > 0 ? Math.min(Math.max(0, (rem - 90) / KM_S), Math.max(frMax, 50)) : frMax;
        if (vs.some((x) => x.dist > reach)) { log(`Verband · ${m.caption}: Schmutzwasserpumpe zu weit (${Math.round(Math.max(...vs.map((x) => x.dist)))} km)`, 'warn'); continue; }
        log(`Verband · ${m.caption}: Pumpen-Hilfe ${S.testmodus ? 'würde ' : ''}schicke ${vs.map((x) => `${tname(x.type)} (${x.dist.toFixed(1)} km)`).join(', ')}`, 'fr');
        if (await alarm(m, page, chosen)) { nP++; sent++; rep('pumpenHilfe'); chosen.forEach((id) => { reserved.set(id, Date.now() + 180000); sentAt.set(id, Date.now()); }); vs.forEach((v) => { if (freeByType[v.type]) freeByType[v.type]--; }); }
      }
      [...pumpAt.keys()].forEach((id) => { if (!missions.some((x) => x.id === id)) pumpAt.delete(id); });
    }

    saveStats(); renderStats();
    if (S.notfallReset && own.length >= 10 && own.every((m) => String(m.icon || '').includes('rot'))) {
      if (++stuckRounds >= 3) { log('Notfall-Reset: alle Einsätze rot – Fahrzeuge zurück', 'warn'); for (const m of own) await act(`/missions/${m.id}/backalarmAll`); stuckRounds = 0; }
    } else stuckRounds = 0;
    if (onlyIds) return;
    lastPass = { sent, skipped, quickSkipped, own: own.length };
    if (!sent && own.length) {
      if (!idleLogged) { idleLogged = true; log(`Pause: aktuell kann kein Einsatz bedient werden (${skipped} übersprungen) – warte auf freie Fahrzeuge`, 'warn'); }
    } else idleLogged = false;
    const alive = new Set(missions.map((m) => m.id));
    [...recentlySent.keys()].forEach((id) => { if (!alive.has(id)) recentlySent.delete(id); });
    [...frDone].forEach((id) => { if (!alive.has(id)) frDone.delete(id); });
    [...frRetry.keys()].forEach((id) => { if (!alive.has(id)) frRetry.delete(id); });
    [...skipSeen.keys()].forEach((k) => { const id = +String(k).replace(/^\D+/, ''); if (!alive.has(id)) skipSeen.delete(k); });
    { let ch = false; [...engCounted.keys()].forEach((id) => { if (!alive.has(id)) { engCounted.delete(id); ch = true; } }); if (ch) saveEngCounted(); }
    ui.counts && (ui.counts.textContent = `${own.length} eigene · ${missions.length - own.length} Verband`);
  }

  // ================================================================== Sprechwünsche
  async function transports(apiVehicles) {
    for (const v of apiVehicles.filter((x) => x.fms_real === 5)) {
      if (!running) return;
      await handleSpeech(v);
    }
  }
  const speechDone = new Map();
  const speechFail = new Map(); // Fahrzeug -> { n: Versuche, t }
  async function handleSpeech(v) {
    {
      if (speechDone.get(v.id) > Date.now() - 30000) return; // gerade erst bearbeitet
      // klappt das Spiel-Ziel nicht (z. B. Übergabepunkt bei der Bergrettung), nicht endlos weiter versuchen
      // gezählt wird nur, wenn dasselbe Ziel erneut angeboten wird (die API hinkt oft nach – das ist kein Fehlschlag)
      speechDone.set(v.id, Date.now());
      v.caption = v.caption || ('Fahrzeug ' + v.id);
      const html = await getText('/vehicles/' + v.id, true); // Sprechwünsche haben Vorrang vor der allgemeinen Anfragebremse
      const d = P(html);
      const opts = { patient: [], gefangener: [] };
      d.querySelectorAll('a[href]').forEach((a) => {
        const m = a.getAttribute('href').match(new RegExp(`/vehicles/${v.id}/(patient|gefangener)/(-?\\d+)`)); if (!m) return;
        const row = a.closest('tr'); const txt = (row || a).textContent.replace(/\s+/g, ' ').trim();
        opts[m[1]].push({ href: a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), id: +m[2], txt });
      });
      // Abrollbehälter/Anhänger wurde verlegt: das Spiel fragt, welches Zugfahrzeug (z. B. WLF) den Transport übernimmt – nächstes freies schicken
      if (!opts.patient.length && !opts.gefangener.length && /Zugfahrzeug soll zum Transport/i.test(html)) {
        const btn = [...d.querySelectorAll(`a[href*="/vehicles/${v.id}/alarm"]`)][0];
        if (!btn) { log(`${v.caption}: Transport wartet auf ein Zugfahrzeug – keines frei`, 'warn'); return; }
        const row = btn.closest('tr'); const txt = (row || btn).textContent.replace(/\s+/g, ' ').replace(/^\s*Alarmieren\s*/, '').trim().slice(0, 60);
        if (S.testmodus) { log(`${v.caption}: würde Zugfahrzeug für den Transport schicken – ${txt} (Test)`, 'info'); return; }
        await getText(btn.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), true);
        log(`${v.caption}: Transport zur neuen Wache – Zugfahrzeug ${txt} geschickt`, 'ok');
        return;
      }
      // Gefangene: die Zellen stehen nicht als Links in der Seite, sondern als Liste im Skript (erb_prisons)
      if (!opts.patient.length && !opts.gefangener.length && /erb_prisons\.push/.test(html)) {
        const num = (x) => parseFloat(String(x).replace(',', '.')) || 0;
        [...html.matchAll(/erb_prisons\.push\((\{.*?\})\);/g)].map((x) => { try { return JSON.parse(x[1]); } catch (e) { return null; } })
          .filter((p) => p && +p.free_cells > 0)
          .sort((a, b) => (a.is_alliance - b.is_alliance) || num(a.distance_in_km) - num(b.distance_in_km)) // eigene Zellen zuerst, dann die nächste
          .forEach((p) => opts.gefangener.push({ href: `/vehicles/${v.id}/gefangener/${p.id}`, id: p.id, txt: (p.caption || p.name) + (p.is_alliance ? ' (Verband)' : '') }));
        if (!opts.gefangener.length) {
          const rel = [...d.querySelectorAll('a[href*="/gefangene/entlassen"]')].find((a) => (a.getAttribute('href') || '').includes('vehicle_id=' + v.id));
          if (rel && S.gefangeneEntlassen) {
            log(`${v.caption}: keine freie Zelle – Gefangener wird entlassen${S.testmodus ? ' (Test)' : ''}`, 'warn');
            await post(rel.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), [['_method', 'post'], ['authenticity_token', csrf()]]);
          } else log(`${v.caption}: Gefangener – keine freie Zelle in Reichweite`, 'warn');
          return;
        }
      }
      const kind = opts.patient.length ? 'patient' : opts.gefangener.length ? 'gefangener' : null;
      if (!kind) return;
      const real = opts[kind].filter((o) => o.id > 0);
      let target;
      if (kind === 'patient' && S.khFachabteilung) {
        // GRTW & Co. haben mehrere Patienten an Bord – das Krankenhaus braucht für ALLE ein freies Bett, sonst nimmt das Spiel den Transport nicht an
        const nPat = Math.max(1, +(((d.body || d).textContent || '').match(/Unsere\s+(\d+)\s+Patienten/i) || [])[1] || 1);
        const score = (o) => {
          const beds = +((o.txt.match(/Freie Betten:?\s*(\d+)/i) || [])[1] ?? 1);
          const spec = /Fachabteilung:?\s*Ja/i.test(o.txt) ? 0 : /Fachabteilung:?\s*Nein/i.test(o.txt) ? 2 : 1;
          const km = parseFloat(((o.txt.match(/(\d+(?:[,.]\d+)?)\s*km/i) || [])[1] || '0').replace(',', '.')) || 0;
          return (beds >= nPat ? 0 : beds > 0 ? 20 : 30) + spec + km / 5 + (o.txt.includes('Verband') ? 0.5 : 0); // Fachabteilung lohnt höchstens ~10 km Umweg
        };
        if (nPat > 1 && !real.some((o) => +((o.txt.match(/Freie Betten:?\s*(\d+)/i) || [])[1] ?? 1) >= nPat)) log(`${v.caption}: ${nPat} Patienten – kein Krankenhaus in der Liste hat genug freie Betten`, 'warn');
        target = real.slice().sort((a, b) => score(a) - score(b))[0]; // stabil: bei Gleichstand bleibt die Spiel-Reihenfolge (Entfernung)
      } else target = real.find((o) => !o.txt.includes('Verband')) || real[0];
      if (!target) { log(`${v.caption}: kein freies Ziel`, 'warn'); return; }
      {
        const sf = speechFail.get(v.id), now = Date.now();
        if (sf && sf.href === target.href && now - sf.t < (sf.n >= 3 ? 30 : 10) * 60e3) {
          if (sf.n >= 3) return; // schon gemeldet, Pause läuft
          sf.n++; sf.t = now;
          if (sf.n >= 3) { log(`${v.caption}: Sprechwunsch lässt sich nicht erledigen (Spiel nimmt das Ziel nicht an) – nächster Versuch in 30 Min., bitte ggf. von Hand prüfen`, 'warn'); return; }
        } else speechFail.set(v.id, { href: target.href, n: 1, t: now });
      }
      log(`${v.caption}: ${kind === 'patient' ? 'Patient' : 'Gefangener'} → ${target.txt.slice(0, 48)}${S.testmodus ? ' (Test)' : ''}`, 'ok');
      if (kind === 'patient') { try {
        const nP = Math.max(1, +(((d.body || d).textContent || '').match(/Unsere\s+(\d+)\s+Patienten/i) || [])[1] || 1);
        const bd = (o) => +((o.txt.match(/Freie Betten:?\s*(\d+)/i) || [])[1] ?? -1); const sp = (o) => (/Fachabteilung:?\s*Ja/i.test(o.txt) ? 1 : /Fachabteilung:?\s*Nein/i.test(o.txt) ? 0 : -1);
        const need = ((((d.body || d).textContent || '').replace(/\s+/g, ' ').match(/benötigt\s*:?\s*([A-ZÄÖÜ][A-Za-zäöüß\- ]{3,30}?)(?=\s*(?:Freie|Krankenhaus|Entfernung|$|\.|,))/) || [])[1] || '').trim();
        khRec({ t: Date.now(), id: target.id, n: target.txt.replace(/\s*(Freie Betten|Entfernung|Fachabteilung|Abgabe).*$/i, '').replace(/\s+\d+([,.]\d+)?\s*km.*$/i, '').trim().slice(0, 40), al: target.txt.includes('Verband') ? 1 : 0, b: bd(target), s: sp(target), p: nP, anyBed: real.some((o) => bd(o) >= nP) ? 1 : 0, anySp: real.some((o) => sp(o) === 1) ? 1 : 0, nd: need, v: v.caption });
      } catch (e) {} }
      if (await act(target.href, true)) rep('transporte');
    }
  }

  // ================================================================== Belohnungen
  async function rewards() {
    const d = P(await getText('/daily_bonuses'));
    for (const f of d.querySelectorAll('form[action*="/daily_bonuses/collect"]')) {
      if (f.querySelector('[disabled],.disabled')) continue;
      log('Tagesbonus abgeholt' + (S.testmodus ? ' (Test)' : ''), 'ok');
      await post(f.getAttribute('action'), [...f.querySelectorAll('input[name]')].filter((i) => i.type !== 'submit').map((i) => [i.name, i.value]));
      break;
    }
    const t = P(await getText('/tasks/index'));
    const f = t.querySelector('form[action*="/tasks/claim_all_rewards"]');
    if (f && !f.querySelector('[disabled],.disabled')) {
      log('Aufgaben-Belohnungen abgeholt' + (S.testmodus ? ' (Test)' : ''), 'ok');
      await post(f.getAttribute('action'), [...f.querySelectorAll('input[name]')].filter((i) => i.type !== 'submit').map((i) => [i.name, i.value]));
    }
    // Adventskalender (1.–26.12.): jeden Tag das Türchen öffnen – 1 Coin, am 6. und 24. sogar 2
    try {
      const now = new Date(); const day = now.getDate(); const key = now.toISOString().slice(0, 10);
      if (now.getMonth() === 11 && day <= 26 && lsGet('lssbot_advent', '') !== key && !S.testmodus) {
        const cal = P(await getText('/event-calendar'));
        const a = [...cal.querySelectorAll('a[href^="/event-calendar/"]')].find((x) => +((x.getAttribute('href').match(/\/event-calendar\/(\d+)/) || [])[1]) === day);
        if (a) {
          const pg = P(await getText(a.getAttribute('href')));
          const fm = pg.querySelector('#iframe-inside-container form, form[action*="event-calendar"]');
          if (fm) await post(fm.getAttribute('action') || a.getAttribute('href'), [...fm.querySelectorAll('input[name]')].filter((i) => i.type !== 'submit').map((i) => [i.name, i.value]));
          const txt = ((pg.querySelector('#iframe-inside-container') || pg.body).textContent || '').replace(/\s+/g, ' ');
          log(/bereits beansprucht/i.test(txt) && !fm ? `Adventskalender: Türchen ${day} war schon offen` : `Adventskalender: Türchen ${day} geöffnet`, 'ok');
          lsSet('lssbot_advent', key);
        }
      }
    } catch (e) { log('Adventskalender: ' + e.message, 'warn'); }
  }

  // ================================================================== Personal: automatische Werbung sicherstellen
  const NO_STAFF = new Set([1, 3, 4, 7, 8, 10, 14, 16, 22, 23, 27]); // Schulen, Krankenhaus, Leitstelle, Bereitstellungsraum, Zellen, Komplexe
  let lastHire = 0;
  async function ensureHiring(force) {
    if (!S.autoWerben || (!force && Date.now() - lastHire < 1800e3)) return;
    lastHire = Date.now();
    const buildings = await getJSON('/api/buildings');
    const off = buildings.filter((b) => b.hiring_automatic === false && !NO_STAFF.has(b.building_type));
    const autoDone = lsGet('lssbot_auto_hire', {}); // Gebäude -> Zeitpunkt (die Gebäudeliste der API ist oft veraltet)
    for (const b of off.filter((x) => !(autoDone[x.id] > Date.now() - 24 * 3600e3)).slice(0, 15)) {
      log(`Personal: automatische Werbung für ${b.caption} eingeschaltet${S.testmodus ? ' (Test)' : ''}`, 'ok');
      if (await act(`/buildings/${b.id}/hire_do/automatic`)) { autoDone[b.id] = Date.now(); lsSet('lssbot_auto_hire', autoDone); }
    }
    // Sollstärke: Ohne Sollstärke (0) stellt die automatische Werbung niemanden ein.
    const vehs = lastApiVehicles || [];
    const dem = {}; vehs.forEach((v) => { const m = crewMax(v); if (m > 0) dem[v.building_id] = (dem[v.building_id] || 0) + m; });
    const byT = {}; buildings.forEach((b) => { byT[b.building_type] = Math.max(byT[b.building_type] || 0, b.personal_count_target || 0); });
    const noTarget = buildings.filter((b) => !b.personal_count_target && !NO_STAFF.has(b.building_type) && (dem[b.id] || 0) > 0);
    for (const b of noTarget.slice(0, 10)) {
      const target = Math.min(300, Math.max(b.personal_count || 0, byT[b.building_type] || Math.max(30, dem[b.id] * 2)));
      const d = P(await getText(`/buildings/${b.id}/edit`));
      const inp = d.querySelector('input[name="building[personal_count_target]"]'); if (!inp) continue;
      const form = inp.closest('form'); const pairs = [];
      [...form.querySelectorAll('input,select,textarea')].forEach((i) => {
        if (!i.name || i.disabled || i.type === 'submit') return;
        if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return;
        if (i.name === 'building[personal_count_target]') return;
        pairs.push([i.name, i.value]);
      });
      pairs.push(['building[personal_count_target]', String(target)]);
      log(`Personal: Sollstärke für ${b.caption} auf ${target} gesetzt${S.testmodus ? ' (Test)' : ''}`, 'ok');
      await post(form.getAttribute('action'), pairs);
    }
    if (S.sollAnheben && vehs.length) await raiseTargets(buildings, dem, force);
  }
  // Sollstärke unter dem Bedarf (volle Besatzung aller Fahrzeuge) → anheben, sonst wirbt das Spiel nicht weiter. Kostet nichts. Nur anheben, nie senken.
  async function raiseTargets(buildings, dem, force) {
    const tried = lsGet('lssbot_soll_try', {}); const now = Date.now(); let n = 0;
    const low = buildings.filter((b) => +b.personal_count_target > 0 && !NO_STAFF.has(b.building_type) && (dem[b.id] || 0) > +b.personal_count_target && !(tried[b.id] > now - (force ? 600e3 : 12 * 3600e3)))
      .sort((a, b) => (dem[b.id] - b.personal_count_target) - (dem[a.id] - a.personal_count_target));
    for (const b of low.slice(0, force ? 40 : 10)) {
      let d; try { d = P(await getText(`/buildings/${b.id}/edit`)); } catch (e) { continue; }
      const inp = d.querySelector('input[name="building[personal_count_target]"]'); if (!inp) continue;
      const mx = +inp.getAttribute('max') || 300; const target = Math.min(mx, dem[b.id]);
      tried[b.id] = now; if (target <= +b.personal_count_target) continue;
      const form = inp.closest('form'); const pairs = [];
      [...form.querySelectorAll('input,select,textarea')].forEach((i) => {
        if (!i.name || i.disabled || i.type === 'submit' || i.type === 'file') return;
        if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return;
        if (i.name === 'building[personal_count_target]') return;
        pairs.push([i.name, i.value]);
      });
      pairs.push(['building[personal_count_target]', String(target)]);
      if (await post(form.getAttribute('action'), pairs)) { n++; log(`Personal: Sollstärke ${b.caption} ${b.personal_count_target} → ${target} (Bedarf ${dem[b.id]})${S.testmodus ? ' (Test)' : ''}`, 'ok'); }
    }
    lsSet('lssbot_soll_try', tried);
    return n;
  }

  // ================================================================== Personal: Zuweisung, Ausbildung, Status 6
  const training = (t) => {
    const vt = GD.vehicleTypes[String(t)] || {}; const st = vt.staff || {};
    if (vt.isTrailer || +st.max === 0) return { keys: [], min: 0, max: 0, all: false, reqMin: 0, perKey: {} }; // Anhänger haben keine eigene Besatzung
    const entries = Object.values(st.training || {}).flatMap((o) => Object.entries(o || {}));
    const keys = [...new Set(entries.map(([k]) => k))];
    const all = entries.some(([, r]) => r && r.all);
    const reqMin = entries.reduce((s, [, r]) => s + (r && !r.all ? +r.min || 0 : 0), 0);
    const perKey = {}; entries.forEach(([k, r]) => { if (r && !r.all) perKey[k] = Math.max(perKey[k] || 0, +r.min || 1); });
    const min = st.min != null ? +st.min : 1;
    let rq = reqMin;
    // z. B. Dekon-P: fährt ohne Ausbildung, zählt am Einsatz aber nur mit X Ausgebildeten (trainingAtScene)
    if (+st.trainingAtScene > 0 && keys.length === 1 && !all) { const need = Math.min(+st.trainingAtScene, st.max != null ? +st.max : +st.trainingAtScene); rq = Math.max(rq, need); perKey[keys[0]] = Math.max(perKey[keys[0]] || 0, need); }
    return { keys, min, max: st.max != null ? +st.max : min, all, reqMin: rq, perKey };
  };
  // Höchstbesatzung: Spielmaximum, außer der Spieler hat am Fahrzeug bewusst weniger eingestellt
  const crewMax = (v) => { const { max } = training(v.vehicle_type); const o = v.max_personnel_override; return o != null && +o > 0 && +o < max ? +o : max; };
  // Anhänger mit Ausbildungspflicht (Anh SwPu, MZB, NEA200 …): die Ausbildung braucht die Besatzung des Zugfahrzeugs
  let TOW = new Map(); // Zugfahrzeug-ID -> [Anhänger-Typen]
  const buildTow = (apiVehicles) => { const m = new Map(); apiVehicles.forEach((x) => { if (x.tractive_vehicle_id && !x.tractive_random && ((GD.vehicleTypes[String(x.vehicle_type)] || {}).staff || {}).training) { const l = m.get(x.tractive_vehicle_id) || []; l.push(x.vehicle_type); m.set(x.tractive_vehicle_id, l); } }); TOW = m; };
  const trainingV = (v) => {
    const base = training(v.vehicle_type); const tl = TOW.get(v.id); if (!tl || !base.max) return base;
    const t = { keys: base.keys.slice(), min: base.min, max: base.max, all: base.all, reqMin: base.reqMin, perKey: Object.assign({}, base.perKey) };
    tl.forEach((tt) => Object.values(((GD.vehicleTypes[String(tt)] || {}).staff || {}).training || {}).forEach((o) => Object.entries(o || {}).forEach(([k, r]) => {
      if (!t.keys.includes(k)) t.keys.push(k);
      if (r && r.all) t.all = true; else { const n = +(r && r.min) || 0; if (n <= 0) return; if ((t.perKey[k] || 0) < n) { t.reqMin += n - (t.perKey[k] || 0); t.perKey[k] = n; } }
    })));
    return t;
  };
  // Wie viele Leute mit Ausbildung „key“ braucht die Wache für ihre Fahrzeuge?
  const trainedNeed = (v) => { const t = trainingV(v); if (!t.keys.length) return 0; return t.all ? crewMax(v) : Math.min(crewMax(v), t.reqMin || t.min); };
  let lastStaff = 0, lastSchool = 0, lastS6 = 0;
  const staffSkip = {}; // Fahrzeug → Zeitpunkt, bis zu dem es nicht erneut geprüft wird (kein passendes Personal frei)
  const TRAIN_KEY = 'lssbot_training_pending';
  const loadPending = () => { let p = {}; try { p = JSON.parse(localStorage.getItem(TRAIN_KEY) || '{}'); } catch (e) {} const now = Date.now(); Object.keys(p).forEach((k) => { p[k] = (p[k] || []).filter((x) => x.until > now); if (!p[k].length) delete p[k]; }); return p; };
  const savePending = (p) => { try { localStorage.setItem(TRAIN_KEY, JSON.stringify(p)); } catch (e) {} };

  function deadTrack(apiVehicles) {
    if (!Object.keys(GD.vehicleTypes || {}).length) return;
    buildTow(apiVehicles);
    const now = {}; apiVehicles.forEach((v) => { const t = training(v.vehicle_type); if (t.max > 0 && t.min > 0 && (v.assigned_personnel_count || 0) < t.min) now[v.id] = v.vehicle_type; });
    const ids = new Set(apiVehicles.map((v) => String(v.id))); const reset = [];
    Object.entries(DEAD).forEach(([id, vt]) => { if (now[id] || !ids.has(String(id))) return; Object.keys(ENG).forEach((k) => { if (ENG[k] && specKey(k, vt)) { engReset(k); reset.push(keyLabel(k)); } }); });
    DEAD = now; lsSet('lssbot_dead', DEAD);
    if (reset.length) { saveEng(); try { renderEng(); } catch (e) {} log(`Engpass zurückgesetzt – Fahrzeug jetzt besetzt: ${[...new Set(reset)].join(', ')}`, 'ok'); }
  }

  async function assignStaff(apiVehicles, force, limit = 25) {
    if (!S.autoZuweisung) return 0;
    if (!Object.keys(GD.vehicleTypes || {}).length) return 0; // ohne Fahrzeugdaten keine Ausbildungsregeln – lieber nichts zuweisen
    if (!force && Date.now() - lastStaff < 600e3) return 0;
    lastStaff = Date.now();
    const now = Date.now();
    // Ausbildungen, die eine Wache für ihre Sonderfahrzeuge braucht (diese Leute nicht auf normale Fahrzeuge setzen)
    const keysAt = {};
    apiVehicles.forEach((v) => trainingV(v).keys.forEach((k) => { (keysAt[v.building_id] = keysAt[v.building_id] || new Set()).add(k); }));
    // Sparbesatzung: solange auf einer Wache ein Fahrzeug unter Mindestbesatzung steht, bekommen dort alle nur die Mindestbesatzung
    const minCrew = (v) => { const t = training(v.vehicle_type); return Math.min(crewMax(v), Math.max(t.min || 1, t.all ? 0 : (t.reqMin || 0))); };
    const shortAt = new Set();
    if (S.sparBesatzung) apiVehicles.forEach((v) => { if (crewMax(v) > 0 && (v.assigned_personnel_count || 0) < minCrew(v)) shortAt.add(v.building_id); });
    const target = (v) => (S.sparBesatzung && shortAt.has(v.building_id) ? minCrew(v) : crewMax(v));
    const prio = (v) => { const t = training(v.vehicle_type); const a = v.assigned_personnel_count || 0; if (S.sparBesatzung && a < minCrew(v)) return a === 0 ? 0 : 1; return t.keys.length && a < t.min ? 0 : a === 0 ? 1 : 2; };
    const todo = apiVehicles
      .filter((v) => [1, 2, 6].includes(v.fms_real) && crewMax(v) > 0 && (v.assigned_personnel_count || 0) < target(v) && !(staffSkip[v.id] > now))
      .sort((x, y) => prio(x) - prio(y) || (target(y) - (y.assigned_personnel_count || 0)) - (target(x) - (x.assigned_personnel_count || 0)));
    let n = 0, cars = 0, moves = 0;
    const byId = new Map(apiVehicles.map((x) => [x.id, x])), cnt = new Map(), donors = new Set(), movedFrom = [];
    // Spender (Fahrzeuge, aus denen umgesetzt wurde) am Ende mit freiem Personal nachfüllen
    const list = todo.slice(0, limit);
    const appendDonors = () => { // nach den Zielen die Spender anhängen
      donors.forEach((id) => { const dv = byId.get(id); if (dv) list.push(Object.assign({}, dv, { assigned_personnel_count: cnt.get(id) ?? dv.assigned_personnel_count })); });
      donors.clear(); return true;
    };
    for (let i = 0; i < list.length || (donors.size > 0 && appendDonors()); i++) {
      const v = list[i];
      if (!running && !force) break;
      const t = trainingV(v);
      let need = target(v) - (v.assigned_personnel_count || 0);
      const d = P(await getText(`/vehicles/${v.id}/zuweisung`));
      const reserved = keysAt[v.building_id] || new Set();
      const rowsAll = [...d.querySelectorAll('tr[id^="personal_"]')].map((r) => {
        let f = []; try { f = JSON.parse(r.getAttribute('data-filterable-by') || '[]'); } catch (e) {}
        const btn = r.querySelector('a[href*="zuweisungDo"]');
        const oth = [...r.querySelectorAll('a[href*="/vehicles/"]')].map((x) => +(((x.getAttribute('href') || '').match(/\/vehicles\/(\d+)\/?$/) || [])[1])).find(Boolean) || 0;
        const status = (r.querySelectorAll('td')[2] || r).textContent;
        const verf = /Verfügbar/.test(status);
        return { f, btn, oth, verf, ok: !!btn && !oth && verf };
      });
      const free = rowsAll.filter((p) => p.ok);
      let pick;
      if (t.keys.length) {
        const fits = (p) => (t.all ? t.keys.every((k) => p.f.includes(k)) : t.keys.some((k) => p.f.includes(k)));
        let trained = free.filter(fits);
        const wantTrained = t.all ? need : Math.max(1, t.reqMin);
        // Umsetzen: Ausgebildete aus Fahrzeugen holen, die diese Ausbildung nicht brauchen – der Spender muss fahrbereit bleiben
        if (S.umsetzen && trained.length < wantTrained && moves < 30) {
          const extra = [];
          for (const p of rowsAll) {
            if (extra.length + trained.length >= wantTrained || moves + extra.length >= 30) break;
            if (!p.btn || !p.verf || !p.oth || p.oth === v.id || !fits(p)) continue;
            const dv = byId.get(p.oth); if (!dv || ![1, 2, 6].includes(dv.fms_real)) continue;
            const dt = training(dv.vehicle_type);
            if (dt.keys.some((k) => p.f.includes(k))) continue;               // wird dort selbst gebraucht
            const left = (cnt.get(dv.id) ?? (dv.assigned_personnel_count || 0)) - 1;
            if (left < Math.max(1, dt.min || 1)) continue;                     // Spender bliebe ohne Mindestbesatzung
            cnt.set(dv.id, left); donors.add(dv.id); p.moved = dv.caption; extra.push(p);
          }
          trained = trained.concat(extra);
        }
        if (t.all) pick = trained;
        else { // nur ein Teil braucht den Lehrgang: erst Ausgebildete, Rest mit Personal ohne gebrauchte Ausbildung
          const rest = free.filter((p) => !t.keys.some((k) => p.f.includes(k)) && !p.f.some((k) => reserved.has(k))).sort((x, y) => x.f.length - y.f.length);
          // je Ausbildung die geforderte Anzahl (z. B. ITW: 2× Intensiv + 1× Notarzt), jede Person nur einmal
          const sel = [];
          Object.entries(t.perKey || {}).forEach(([k, n]) => { trained.filter((p) => p.f.includes(k) && !sel.includes(p)).slice(0, n).forEach((p) => sel.push(p)); });
          if (!sel.length) sel.push(...trained.slice(0, Math.max(1, t.reqMin)));
          pick = [...sel, ...rest];
        }
      } else {
        // normales Fahrzeug: zuerst Personal ohne Ausbildung, dann solches, dessen Ausbildung auf der Wache nicht gebraucht wird
        pick = free.filter((p) => !p.f.some((k) => reserved.has(k))).sort((x, y) => x.f.length - y.f.length);
      }
      if (!pick.length) { staffSkip[v.id] = now + 3600e3; continue; }
      let got = 0;
      for (const p of pick) {
        if (need <= 0) break;
        const href = p.btn.getAttribute('href').replace(/^https?:\/\/[^/]+/, '');
        if (S.testmodus) { need--; got++; continue; }
        await throttle();
        const res = await fetch(href, { method: 'POST', credentials: 'include', headers: { 'X-CSRF-Token': csrf() || '', 'X-Requested-With': 'XMLHttpRequest', Accept: '*/*' } });
        if (res.ok) { need--; got++; rep('zuweisungen'); if (p.moved) { moves++; movedFrom.push(p.moved); } }
      }
      if (got) { n += got; cars++; log(`Zuweisung: ${v.caption} +${got} Person${got > 1 ? 'en' : ''} (${(v.assigned_personnel_count || 0) + got}/${crewMax(v)})${movedFrom.length ? ' – umgesetzt aus ' + [...new Set(movedFrom)].join(', ') : ''}${S.testmodus ? ' (Test)' : ''}`, 'ok'); }
      movedFrom.length = 0;
      if (need > 0) staffSkip[v.id] = now + 3600e3; // Rest fehlt: später erneut (z. B. nach Ausbildung)
    }
    if (cars > 1) log(`Zuweisung: ${n} Personen auf ${cars} Fahrzeuge verteilt`, 'ok');
    if (S.besatzungTauschen) { try { n += await fixCrews(apiVehicles, force); } catch (e) {} }
    return n;
  }
  // Fahrzeuge, die das Spiel wegen fehlender Ausbildung abgelehnt hat: Unausgebildete raus, freie Ausgebildete rein
  const freedOnce = lsGet('lssbot_freed', {});
  async function fixCrews(apiVehicles, force) {
    const now = Date.now(); let swapped = 0;
    const byIdF = new Map(apiVehicles.map((x) => [x.id, x]));
    const tow = new Set(); apiVehicles.forEach((x) => { if (noGo[x.id] > now && x.tractive_vehicle_id && TOW.has(x.tractive_vehicle_id)) tow.add(x.tractive_vehicle_id); }); // abgelehnter Anhänger → sein Zugfahrzeug prüfen
    const list = apiVehicles.filter((v) => (noGo[v.id] > now || tow.has(v.id)) && [1, 2, 6].includes(v.fms_real) && trainingV(v).max > 0 && !(staffSkip['fix' + v.id] > now)).slice(0, 10);
    for (const v of list) {
      if (!running && !force) break;
      const t = trainingV(v);
      const d = P(await getText(`/vehicles/${v.id}/zuweisung`));
      const rows = [...d.querySelectorAll('tr[id^="personal_"]')].map((r) => {
        let f = []; try { f = JSON.parse(r.getAttribute('data-filterable-by') || '[]'); } catch (e) {}
        const btn = r.querySelector('a[href*="zuweisungDo"]');
        const oth = [...r.querySelectorAll('a[href*="/vehicles/"]')].map((x) => +(((x.getAttribute('href') || '').match(/\/vehicles\/(\d+)\/?$/) || [])[1])).find(Boolean) || 0;
        const stt = (r.querySelectorAll('td')[2] || r).textContent;
        const verf = /Verfügbar/.test(stt), school = /Unterricht|Lehrgang|Ausbildung/i.test(stt);
        return { f, btn, oth, verf, school };
      });
      const mineAll = rows.filter((p) => p.oth === v.id && p.btn);
      const mine = mineAll.filter((p) => !p.school); // wer gerade im Lehrgang sitzt, fährt nicht mit
      // Besatzung passt inzwischen (z. B. von Hand getauscht): Sperre aufheben
      // je Ausbildung verschiedene Personen (eine Person zählt nur einmal, z. B. SAR-Hubschrauber)
      const distinctOk = () => { const used = new Set(); return Object.entries(t.perKey || {}).sort((a, b) => mine.filter((p) => p.f.includes(a[0])).length - mine.filter((p) => p.f.includes(b[0])).length).every(([k, n]) => { const c = mine.filter((p) => p.f.includes(k) && !used.has(p)).slice(0, n); c.forEach((p) => used.add(p)); return c.length >= n; }); };
      const okNow = mine.length >= Math.max(1, t.min || 1) && (t.all ? mine.every((p) => t.keys.every((k) => p.f.includes(k))) : distinctOk());
      if (okNow && freedOnce[v.id] > now - 24 * 3600e3) { staffSkip['fix' + v.id] = now + 3600e3; continue; } // schon einmal freigegeben und wieder abgelehnt: Spiel will etwas anderes – Sperre laufen lassen
      if (okNow) { freedOnce[v.id] = now; lsSet('lssbot_freed', freedOnce); apiVehicles.forEach((x) => { if (x.tractive_vehicle_id === v.id) delete noGo[x.id]; }); delete noGo[v.id]; delete noGoCrew[v.id]; unmanned.delete(v.id); lsSet('lssbot_nogo', noGo); lsSet('lssbot_nogo_crew', noGoCrew); log(`Besatzung: ${v.caption} passt jetzt – wieder frei`, 'ok'); continue; }
      const free = rows.filter((p) => p.btn && !p.oth && p.verf);
      // keine freien Ausgebildeten: aus Fahrzeugen der Wache holen, die diese Ausbildung nicht brauchen (z. B. DGL-Person im normalen FuStW)
      const vById = new Map(apiVehicles.map((x) => [x.id, x])), left = {};
      rows.forEach((p) => {
        if (!p.btn || !p.verf || !p.oth || p.oth === v.id) return;
        const dv = vById.get(p.oth); if (!dv || ![1, 2].includes(dv.fms_real)) return;
        const dt = training(dv.vehicle_type); if (dt.keys.some((k) => p.f.includes(k))) return;
        const l = left[dv.id] ?? (dv.assigned_personnel_count || 0); if (l - 1 < Math.max(1, dt.min || 1)) return;
        left[dv.id] = l - 1; p.donor = dv.id; free.push(p);
      });
      const has = (p, k) => p.f.includes(k);
      const out = [], inn = [], dropOnly = [];
      // Besatzung im Lehrgang gegen freie Leute (mit derselben benötigten Ausbildung) tauschen
      mineAll.filter((p) => p.school).forEach((p) => {
        const need = t.all ? t.keys : t.keys.filter((k) => has(p, k));
        const c = free.find((x) => !inn.includes(x) && need.every((k) => has(x, k))); if (c) { out.push(p); inn.push(c); }
      });
      if (!t.keys.length) { /* keine Ausbildungspflicht: nur der Lehrgangs-Tausch */ }
      else if (t.all) {
        const bad = mine.filter((p) => !t.keys.every((k) => has(p, k)));
        const good = free.filter((p) => !inn.includes(p) && t.keys.every((k) => has(p, k)));
        const k0 = inn.length; for (let i = 0; i < Math.min(bad.length, good.length); i++) { out.push(bad[i]); inn.push(good[i]); }
        // übrige Unausgebildete einfach rausnehmen, wenn danach noch genug Ausgebildete drin sind (z. B. ELW 2 Drohne mit 9 Leuten)
        const rest = bad.slice(inn.length - k0);
        if (rest.length && mine.length - bad.length + (inn.length - k0) >= Math.max(1, t.min || 1)) rest.forEach((p) => dropOnly.push(p));
      } else {
        const removable = mine.filter((p) => !t.keys.some((k) => has(p, k)));
        Object.entries(t.perKey || {}).forEach(([k, n]) => {
          const lack = n - mine.filter((p) => has(p, k)).length - inn.filter((p) => has(p, k)).length;
          const cands = free.filter((p) => has(p, k) && !inn.includes(p));
          for (let i = 0; i < Math.min(lack, cands.length) && removable.length; i++) { out.push(removable.shift()); inn.push(cands[i]); }
        });
      }
      if (!inn.length && !dropOnly.length) { staffSkip['fix' + v.id] = now + 900e3; continue; } // keine freien Ausgebildeten – in 15 Min. erneut (Spender kann zurück sein)
      if (S.testmodus) { log(`Besatzung: ${v.caption} – würde ${inn.length} Unausgebildete gegen Ausgebildete tauschen (Test)`, 'ok'); continue; }
      const hdr = { 'X-CSRF-Token': csrf() || '', 'X-Requested-With': 'XMLHttpRequest', Accept: '*/*' };
      let ok = 0;
      for (let i = 0; i < inn.length; i++) {
        await throttle(); const r1 = await fetch(out[i].btn.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), { method: 'POST', credentials: 'include', headers: hdr });
        if (!r1.ok) break;
        await throttle(); const r2 = await fetch(inn[i].btn.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), { method: 'POST', credentials: 'include', headers: hdr });
        if (r2.ok) ok++;
      }
      for (const p of dropOnly) { await throttle(); const r = await fetch(p.btn.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), { method: 'POST', credentials: 'include', headers: hdr }); if (r.ok) ok++; }
      if (ok) { swapped += ok; apiVehicles.forEach((x) => { if (x.tractive_vehicle_id === v.id) delete noGo[x.id]; }); delete noGo[v.id]; delete noGoCrew[v.id]; lsSet('lssbot_nogo', noGo); lsSet('lssbot_nogo_crew', noGoCrew); log(`Besatzung: ${v.caption} – ${ok} Personen getauscht/herausgenommen (falsche Ausbildung oder im Lehrgang)`, 'ok'); }
    }
    return swapped;
  }

  async function trainStaff(apiVehicles, force) {
    if (!S.autoAusbildung) return 0;
    if (!force && Date.now() - lastSchool < 1800e3) return 0;
    lastSchool = Date.now();
    // Ausbildung läuft nur an eigenen Schulen (kostenlos) – daher keine Kontostand-Sperre mehr.
    const typeValue = {}; Object.keys(ENG).forEach((k) => { if (!ENG[k]) return; vehForKey(k).forEach((t) => { typeValue[t] = Math.max(typeValue[t] || 0, engValue(k)); }); });
    // Bedarf: pro Wache und Ausbildung; Fahrzeuge, die ohne Ausbildung gar nicht fahren können, zuerst
    const need = {};
    apiVehicles.forEach((v) => {
      const t = trainingV(v); if (!t.keys.length) return;
      // eine passende Ausbildung reicht – außer alle brauchen mehrere (z. B. ELW 2 Drohne: Drohne UND ELW 2)
      (t.all && t.keys.length > 1 ? t.keys : [t.keys[0]]).forEach((key) => {
        const id = v.building_id + '|' + key;
        const e = (need[id] = need[id] || { req: 0, dead: 0, val: 0, others: [] });
        e.req += trainedNeed(v);
        if ((v.assigned_personnel_count || 0) < t.min || noGo[v.id] > Date.now()) { e.dead++; e.deadVid = e.deadVid || v.id; } // vom Spiel abgelehnt zählt wie leer
        e.val = Math.max(e.val, typeValue[v.vehicle_type] || 0);
        if (t.all) t.keys.forEach((k) => { if (k !== key && !e.others.includes(k)) e.others.push(k); });
      });
    });
    // Künftiger Bedarf: Fahrzeuge, die noch kommen (Kauf-Kette, Erweiterung fertig/im Bau) und Ausbildung brauchen –
    // so ist das Personal schon ausgebildet, wenn das Fahrzeug gekauft wird
    const buildings = await getJSON('/api/buildings');
    const haveAt = {}; apiVehicles.forEach((v) => { haveAt[v.building_id + ':' + v.vehicle_type] = 1; });
    const future = (bid, vt, val) => {
      const t = training(vt); if (!t.keys.length || haveAt[bid + ':' + vt]) return;
      const id = bid + '|' + t.keys[0];
      const e = (need[id] = need[id] || { req: 0, dead: 0, val: 0 });
      e.req = Math.max(e.req, t.all ? t.max : (t.reqMin || t.min || 1)); e.val = Math.max(e.val, val); e.future = true;
    };
    KETTEN.forEach((k) => future(k.bid, k.vt, Math.max(typeValue[k.vt] || 0, 1)));
    buildings.forEach((b) => (b.extensions || []).forEach((e) => extUnlocks(b.building_type, e.caption).forEach((vt) => { if (typeValue[vt] > 0) future(b.id, vt, typeValue[vt]); })));
    // Reihenfolge: entgangene Credits zählen am meisten; Fahrzeuge, die ohne Ausbildung gar nicht fahren, bekommen einen Bonus
    const prio = (e) => (e.dead > 0 ? 1e12 : 0) + e.val + e.dead * 100; // leere Fahrzeuge immer zuerst
    const list = Object.entries(need).sort((a, b) => prio(b[1]) - prio(a[1]) || b[1].req - a[1].req);
    if (!list.length) return 0;
    const pending = loadPending();
    const vById = new Map(apiVehicles.map((x) => [x.id, x]));
    const schools = buildings.filter((b) => [1, 3, 8, 10, 27].includes(b.building_type));
    const schoolForms = {};
    const waitKeys = [], inCourseNow = {};
    // Welche Schule bildet welche Ausbildung aus? (aus den Fahrzeugdaten: Feuerwehr, Rettungsdienst, Polizei, THW, Wasserrettung)
    const SCHOOL_OF = { Feuerwehr: 1, Rettungsdienst: 3, Polizei: 8, THW: 10, Wasserrettung: 27, Seenotrettung: 27 };
    const keySchool = {};
    Object.values(GD.vehicleTypes || {}).forEach((vt) => Object.entries(((vt || {}).staff || {}).training || {}).forEach(([sec, o]) => Object.keys(o || {}).forEach((k) => { if (SCHOOL_OF[sec] && !keySchool[k]) keySchool[k] = SCHOOL_OF[sec]; })));
    let classes = 0, people = 0;
    for (const [id, e] of list) {
      if (classes >= 8 || (!running && !force)) break;
      const [bid, key] = id.split('|');
      // Personal der Wache: wer hat die Ausbildung schon, wer nicht?
      const pd = P(await getText(`/buildings/${bid}/schooling_personal_select`));
      const boxes = [...pd.querySelectorAll('input.schooling_checkbox')];
      let have = boxes.filter((c) => c.getAttribute(key) === 'true').length;
      // Ausgebildete, die in einem anderen Sonderfahrzeug sitzen und dort selbst gebraucht werden (z. B. MEK-Leute im SEK), zählen nicht
      if (e.dead > 0 && e.deadVid) {
        try {
          const zd = P(await getText(`/vehicles/${e.deadVid}/zuweisung`)); let locked = 0;
          zd.querySelectorAll('tr[id^="personal_"]').forEach((r) => {
            let f = []; try { f = JSON.parse(r.getAttribute('data-filterable-by') || '[]'); } catch (x) {}
            if (!f.includes(key)) return;
            const oth = [...r.querySelectorAll('a[href*="/vehicles/"]')].map((x) => +(((x.getAttribute('href') || '').match(/\/vehicles\/(\d+)\/?$/) || [])[1])).find(Boolean) || 0;
            const ov = oth && vById.get(oth); if (!ov) return;
            const ot = training(ov.vehicle_type); if (ot.keys.includes(key)) return;
            if (ot.keys.some((k) => f.includes(k))) locked++;
          });
          have -= locked;
        } catch (x) {}
      }
      const inCourse = (pending[id] || []).reduce((s, x) => s + x.n, 0);
      const missing = e.req - have - inCourse;
      if (missing <= 0) continue;
      // freie Schule mit passendem Lehrgang finden
      let school = null, option = null, form = null; const offering = [];
      for (const sc of schools) {
        if (!(sc.id in schoolForms)) {
          const d = P(await getText('/buildings/' + sc.id));
          schoolForms[sc.id] = [...d.querySelectorAll('form')].find((f) => /\/education$/.test(f.getAttribute('action') || '')) || null;
        }
        if (keySchool[key] && sc.building_type === keySchool[key]) offering.push(sc);
        const f = schoolForms[sc.id]; if (!f) continue; // ohne Formular: alle Klassenräume belegt
        const o = [...f.querySelectorAll('select[name=education_select] option')].find((x) => x.value.split(':')[0] === key);
        if (o) { school = sc; option = o; form = f; break; }
      }
      const cands = boxes.filter((c) => c.getAttribute(key) === 'false' && !c.disabled && !/Derzeit nicht verfügbar|In Ausbildung/i.test((c.closest('tr') || {}).textContent || ''))
        .sort((a, b) => ((e.others || []).filter((k) => b.getAttribute(k) === 'true').length - (e.others || []).filter((k) => a.getAttribute(k) === 'true').length) || (nTrain(a) - nTrain(b))); // wer die andere Ausbildung schon hat, zuerst – sonst die mit den wenigsten Ausbildungen (eine Person sitzt immer nur in einem Fahrzeug)
      if (!school) { if (offering.length && cands.length) waitKeys.push({ key, bid: +bid, missing, cands, offering }); continue; }
      { // Leute dieser Wache, die schon in genau diesem Lehrgang sitzen (auch aus einem anderen Browser gestartet), zählen mit
        const title = option.textContent.replace(/\s*\(.*$/, '').trim();
        let live = 0;
        if (title) { try { const pp = P(await getText(`/buildings/${bid}/personals`)); live = [...pp.querySelectorAll('tr')].filter((r) => { const tx = r.textContent.replace(/\s+/g, ' '); return /Im Unterricht:/.test(tx) && tx.includes('Im Unterricht: ' + title); }).length; } catch (x) {} }
        if (live >= missing) { if (!S.testmodus) { (pending[id] = pending[id] || []).push({ n: live, until: Date.now() + 2 * 86400e3 }); savePending(pending); } continue; }
      }
      // Leute aus Fahrzeugen nur nehmen, wenn das Fahrzeug danach noch fahren kann (sonst steht z. B. ein HLF 3 Tage still)
      let okCands = cands;
      try {
        const anyV = apiVehicles.find((x) => x.building_id === +bid && training(x.vehicle_type).max > 0);
        if (anyV) {
          const zd = P(await getText(`/vehicles/${anyV.id}/zuweisung`)); const where = {}, avail = {};
          zd.querySelectorAll('tr[id^="personal_"]').forEach((r) => {
            const pid = r.id.replace('personal_', ''); const oth = [...r.querySelectorAll('a[href*="/vehicles/"]')].map((x) => +(((x.getAttribute('href') || '').match(/\/vehicles\/(\d+)\/?$/) || [])[1])).find(Boolean) || 0;
            where[pid] = oth; if (oth && /Verfügbar/.test((r.querySelectorAll('td')[2] || r).textContent)) avail[oth] = (avail[oth] || 0) + 1;
          });
          const free0 = [], spare = [];
          cands.forEach((c) => {
            const vid = where[c.value]; if (!vid) { free0.push(c); return; }
            const ov = vById.get(vid); if (!ov) { free0.push(c); return; }
            const ot = trainingV(ov); const dead = noGo[vid] > Date.now() || (avail[vid] || 0) < Math.max(1, ot.min || 1);
            if (dead || ((avail[vid] || 0) - 1 >= Math.max(1, ot.min || 1) && !ot.keys.some((k) => c.getAttribute(k) === 'true'))) { avail[vid] = (avail[vid] || 0) - 1; spare.push(c); }
          });
          okCands = [...spare.filter((c) => (e.others || []).some((k) => c.getAttribute(k) === 'true')), ...free0, ...spare.filter((c) => !(e.others || []).some((k) => c.getAttribute(k) === 'true'))];
        }
      } catch (x) {}
      const pick = okCands.slice(0, Math.min(10, S.volleKlassen ? 10 : missing));
      if (!pick.length) continue;
      const b = buildings.find((x) => x.id === +bid);
      log(`Ausbildung: ${pick.length}× ${option.textContent.trim()} für ${b ? b.caption : bid} an ${school.caption}${S.testmodus ? ' (Test)' : ''}`, 'ok');
      { const al0 = allianceShareFields(form, pick.length, e.dead > 0); if (al0.duration !== '0') log(`Ausbildung: ${10 - pick.length} freie Plätze kostenlos für den Verband freigegeben (${al0.label})`, 'fr'); }
      const al = allianceShareFields(form, pick.length, e.dead > 0);
      const pairs = [['utf8', '✓'], ['authenticity_token', form.querySelector('input[name=authenticity_token]')?.value || csrf()], ['building_rooms_use', '1'], ['education_select', option.value], ['alliance[duration]', al.duration], ['alliance[cost]', al.cost]];
      pick.forEach((c) => pairs.push(['personal_ids[]', c.value]));
      pairs.push(['commit', 'Ausbilden']);
      if (await post(form.getAttribute('action'), pairs)) {
        classes++; people += pick.length; delete schoolForms[school.id]; inCourseNow[id] = (inCourseNow[id] || 0) + pick.length;
        if (!S.testmodus) {
          rep('ausbildungen', pick.length);
          const days = +((option.textContent.match(/(\d+)\s*Tag/) || [])[1]) || 7;
          (pending[id] = pending[id] || []).push({ n: pick.length, until: Date.now() + (days + 1) * 86400e3 });
          savePending(pending);
        }
      }
    }
    // Verbandslehrgänge: freie Plätze für Ausbildungen nutzen, auf die sonst gewartet wird
    if (S.verbandLehrgaenge && waitKeys.length) people += await joinAllianceClasses(waitKeys, pending);
    // Klassenräume: Lehrgänge warten auf einen freien Raum → einen Raum dazubauen
    if (S.klassenraeume && waitKeys.length) await buildClassroom(waitKeys, buildings);
    return people;
  }

  // Freie Lehrgangsplätze für den Verband: kürzeste Freigabedauer, Preis 0 – nur aus den Optionen, die das Formular wirklich anbietet
  function allianceShareFields(form, used, urgentCourse) {
    const off = { duration: '0', cost: '0', label: '' };
    if (!S.lehrgangTeilen || urgentCourse || used >= 10) return off;
    const ds = form.querySelector('select[name="alliance[duration]"]'), cs = form.querySelector('select[name="alliance[cost]"]');
    if (!ds || !cs) return off;
    const dur = [...ds.options].filter((o) => o.value && o.value !== '0' && +o.value > 0).sort((a, b) => +a.value - +b.value)[0];
    const free = [...cs.options].find((o) => o.value === '0' || /^0\b|kostenlos|gratis/i.test(o.textContent.trim()));
    if (!dur || !free) return off;
    return { duration: dur.value, cost: free.value, label: dur.textContent.trim() };
  }
  async function joinAllianceClasses(waitKeys, pending) {
    const d = P(await getText('/schoolings'));
    const h = [...d.querySelectorAll('h1,h2,h3,h4')].find((x) => /Offene Lehrgänge/.test(x.textContent)); if (!h) return 0;
    let tb = h.nextElementSibling; while (tb && tb.tagName !== 'TABLE' && !(tb.querySelector && tb.querySelector('table'))) tb = tb.nextElementSibling;
    if (!tb) return 0; if (tb.tagName !== 'TABLE') tb = tb.querySelector('table');
    let n = 0;
    for (const tr of tb.querySelectorAll('tbody tr')) {
      const a = tr.querySelector('a[href*="/schoolings/"]'); if (!a) continue;
      const cost = +((tr.textContent.match(/(\d[\d.]*)\s*Credits/) || [])[1] || '0').replace(/\./g, '');
      if (cost > S.verbandLehrgangMaxCr) continue;
      const href = a.getAttribute('href').replace(/^https?:\/\/[^/]+/, '');
      const page = await getText(href);
      const key = (page.match(/globalEducationKey\s*=\s*['"]([^'"]+)['"]/) || [])[1];
      let seats = +((page.match(/Freie Plätze[^0-9]*(\d+)/) || [])[1] || 0);
      if (!key || !seats) continue;
      // nur ein Teil der Plätze, damit andere im Verband auch noch reinkommen
      seats = Math.min(seats, Math.max(1, +S.verbandMaxProLehrgang || 5)); // Lehrgänge mit eigenen Leuten stehen nicht mehr unter „offen“
      if (!seats) continue;
      const pick = [];
      for (const w of waitKeys.filter((x) => x.key === key)) {
        const take = w.cands.filter((c) => !pick.includes(c.value)).slice(0, Math.min(seats - pick.length, Math.max(0, w.missing)));
        w.missing -= take.length;
        take.forEach((c) => pick.push(c.value)); w.cands = w.cands.filter((c) => !take.includes(c));
        if (take.length) { const id = w.bid + '|' + key; (pending[id] = pending[id] || []).push({ n: take.length, until: Date.now() + 8 * 86400e3 }); }
        if (pick.length >= seats) break;
      }
      if (!pick.length) continue;
      const pd = P(page);
      const tok = pd.querySelector('form[action$="/education"] input[name=authenticity_token]')?.value || csrf();
      log(`Verbandslehrgang: ${pick.length} Leute in ${a.textContent.trim()} (${fmt(cost)} Cr/Tag/Person)${S.testmodus ? ' (Test)' : ''}`, 'ok');
      const pairs = [['utf8', '✓'], ['authenticity_token', tok]]; pick.forEach((id) => pairs.push(['personal_ids[]', id])); pairs.push(['commit', 'Ausbilden']);
      if (await post(href + '/education', pairs)) { n += pick.length; if (!S.testmodus) { rep('ausbildungen', pick.length); savePending(pending); } }
    }
    return n;
  }

  let lastClassroom = lsGet('lssbot_last_classroom', 0);
  async function buildClassroom(waitKeys, buildings) {
    if (Date.now() - lastClassroom < 6 * 3600e3) return;
    // Schultyp mit dem größten Rückstau
    const byType = {};
    waitKeys.forEach((w) => w.offering.forEach((sc) => { byType[sc.building_type] = (byType[sc.building_type] || 0) + w.missing; }));
    const types = Object.entries(byType).sort((a, b) => b[1] - a[1]).map(([t]) => +t);
    const avail = (await getJSON('/api/credits')).credits_user_current - S.creditReserve;
    for (const bt of types) {
      const list = buildings.filter((b) => b.building_type === bt && !extBusy(b)).sort((a, b) => (a.extensions || []).length - (b.extensions || []).length);
      for (const sc of list) {
        const d = P(await getText('/buildings/' + sc.id));
        const a = [...d.querySelectorAll('a[href*="/extension/credits/"]')].find((x) => !x.classList.contains('disabled') && !x.hasAttribute('disabled'));
        if (!a) continue;
        const price = +(a.textContent.replace(/\D/g, '') || 0);
        if (price > avail) { log(`Klassenraum: ${sc.caption} bräuchte einen weiteren Raum (${fmt(price)} Cr) – wartet auf Credits über der Reserve`, 'warn'); lastClassroom = Date.now() - 5 * 3600e3; return; }
        log(`Klassenraum: baue weiteren Raum an ${sc.caption} (${fmt(price)} Cr) – ${byType[bt]} Leute warten auf einen Lehrgang${S.testmodus ? ' (Test)' : ''}`, 'buy');
        if (await post(a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), [['_method', 'post'], ['authenticity_token', csrf()]])) {
          lastClassroom = Date.now(); lsSet('lssbot_last_classroom', lastClassroom);
          if (!S.testmodus) { rep('bauten'); rep('kaufCredits', price); }
        }
        return;
      }
    }
  }

  // Anhänger ohne (gültiges) Zugfahrzeug an ein passendes Fahrzeug derselben Wache hängen
  let lastTrailer = 0; const trailerWarned = {}; const trailerNoTow = {};
  async function coupleTrailers(apiVehicles, force) {
    if (S.anhaengerKoppeln === false) return 0;
    if (!force && Date.now() - lastTrailer < 3 * 3600e3) return 0;
    lastTrailer = Date.now();
    const vt = (t) => GD.vehicleTypes[String(t)] || {};
    const byId = new Map(apiVehicles.map((v) => [v.id, v]));
    const towing = new Set(apiVehicles.filter((v) => vt(v.vehicle_type).isTrailer && v.tractive_vehicle_id).map((v) => v.tractive_vehicle_id));
    let n = 0; const noTowNew = [];
    for (const tr of apiVehicles) {
      const info = vt(tr.vehicle_type); if (!info.isTrailer || !running && !force) continue;
      // Anhänger mit Ausbildungspflicht (Anh SwPu, MZB …): festes Zugfahrzeug, damit dessen Besatzung passend ausgebildet werden kann
      const trKeys = Object.values((info.staff || {}).training || {}).flatMap((o) => Object.entries(o || {}).filter(([, r]) => r && (r.all || +r.min > 0)).map(([k]) => k));
      const needFixed = trKeys.length > 0;
      if (tr.tractive_random && !needFixed) continue; // „beliebiges Zugfahrzeug“: sucht das Spiel beim Alarmieren selbst aus
      const cur = byId.get(tr.tractive_vehicle_id);
      if (cur && cur.building_id === tr.building_id && !tr.tractive_random) continue; // festes Zugfahrzeug an derselben Wache
      if (trailerWarned[tr.id] && Date.now() - trailerWarned[tr.id] < 6 * 3600e3) continue; // kein Zugfahrzeug an der Wache: nicht jede Runde neu nachsehen
      // Erlaubte Zugfahrzeuge liefert das Spiel selbst (Auswahlliste im Bearbeiten-Formular)
      const d = P(await getText(`/vehicles/${tr.id}/edit`));
      const f = [...d.querySelectorAll('form')].find((x) => x.querySelector('[name="vehicle[tractive_vehicle_id]"]')); if (!f) continue;
      const opts = [...f.querySelectorAll('select[name="vehicle[tractive_vehicle_id]"] option')].map((o) => byId.get(+o.value)).filter((x) => x && x.building_id === tr.building_id);
      const fitT = (x) => (needFixed && trKeys.every((k) => training(x.vehicle_type).keys.includes(k)) ? 0 : 1); // Zugfahrzeug, dessen Leute die Ausbildung ohnehin haben
      const cands = opts.sort((a, b) => (fitT(a) - fitT(b)) || (towing.has(a.id) - towing.has(b.id)) || (needFixed ? 0 : ((training(a.vehicle_type).keys.length ? 1 : 0) - (training(b.vehicle_type).keys.length ? 1 : 0))));
      if (!cands.length) { if (!trailerWarned[tr.id]) { trailerWarned[tr.id] = Date.now(); noTowNew.push(tr); } continue; }
      const tv = cands[0];
      const pairs = [];
      f.querySelectorAll('input,select,textarea').forEach((i) => {
        if (!i.name || i.type === 'submit' || i.type === 'file') return;
        if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return;
        if (i.name === 'vehicle[tractive_vehicle_id]' || (i.name === 'vehicle[tractive_random]' && i.type === 'checkbox')) return;
        let v = i.value; if (i.tagName === 'SELECT') { const o = i.querySelector('option[selected]') || i.options[i.selectedIndex]; v = o ? o.value : ''; }
        if (v === '' && /personal_max|start_delay/.test(i.name)) return; // leere Zahl lehnt das Spiel ab
        pairs.push([i.name, v]);
      });
      pairs.push(['vehicle[tractive_vehicle_id]', String(tv.id)]);
      if (towing.has(tv.id) && !needFixed) pairs.push(['vehicle[tractive_random]', '1']); // alle passenden ziehen schon etwas: beliebiges freies Zugfahrzeug
      log(`Anhänger: ${tr.caption} → Zugfahrzeug ${tv.caption}${towing.has(tv.id) ? ' (sonst beliebiges freies)' : ''}${S.testmodus ? ' (Test)' : ''}`, 'ok');
      if (S.testmodus) continue;
      if (await post(f.getAttribute('action'), pairs)) { n++; towing.add(tv.id); }
    }
    if (noTowNew.length) { // eine Sammelzeile statt einer Warnung pro Anhänger
      noTowNew.forEach((tr) => { trailerNoTow[tr.id] = { c: tr.caption, t: tname(tr.vehicle_type), b: tr.building_id }; });
      const by = {}; Object.values(trailerNoTow).forEach((x) => { by[x.t] = (by[x.t] || 0) + 1; });
      log(`Anhänger: ${Object.keys(trailerNoTow).length} ohne passendes Zugfahrzeug an ihrer Wache (${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([t, k]) => t + ' ×' + k).join(', ')}) – Liste in der Diagnose`, 'warn');
    }
    return n;
  }
  async function wakeStatus6(apiVehicles) {
    if (!S.status6Zurueck || Date.now() - lastS6 < 600e3) return;
    lastS6 = Date.now();
    const hot = new Set(); Object.entries(ENG).filter(([, n]) => n >= 3).forEach(([k]) => vehForKey(k).forEach((t) => hot.add(t)));
    const list = apiVehicles.filter((v) => v.fms_real === 6 && hot.has(v.vehicle_type)).slice(0, 5);
    for (const v of list) {
      log(`Status 6 → 2: ${v.caption} wird wieder einsatzbereit gemeldet${S.testmodus ? ' (Test)' : ''}`, 'ok');
      await act(`/vehicles/${v.id}/set_fms/2`);
    }
  }

  // ================================================================== Ausbau
  async function budget() { const c = await getJSON('/api/credits'); return c.credits_user_current - S.creditReserve; }
  const failedBuy = lsGet('lssbot_failed_buy', {}); { const now = Date.now(); Object.keys(failedBuy).forEach((k) => { if (!(+failedBuy[k] > now)) delete failedBuy[k]; }); lsSet('lssbot_failed_buy', failedBuy); } // abgelaufene Sperren wegräumen (wuchs sonst auf Tausende)
  // Kaufseite: kaufbar? max = freie Plätze für den Typ (0 = Wache voll), locked = Ausbildung/Erweiterung fehlt
  async function buyInfo(buildingId, vt) {
    const d = P(await getText(`/buildings/${buildingId}/vehicles/new`));
    const a = [...d.querySelectorAll('a[href*="/credits"]')].find((x) => new RegExp(`/vehicle/\\d+/${vt}/credits`).test(x.getAttribute('href') || ''));
    if (!a) return { ok: false, max: null, locked: true };
    const pu = a.closest('.purchase'); const max = pu && pu.hasAttribute('data-max') ? +pu.getAttribute('data-max') : null;
    const locked = !!(pu && pu.getAttribute('data-locked') && pu.getAttribute('data-locked') !== 'false');
    const ok = !a.classList.contains('disabled') && !a.hasAttribute('disabled') && max !== 0 && !locked;
    return { ok, max, locked };
  }
  async function buyableTypes(buildingId) {
    const d = P(await getText(`/buildings/${buildingId}/vehicles/new`));
    const out = new Set();
    d.querySelectorAll('a[href*="/credits"]').forEach((a) => {
      if (a.classList.contains('disabled') || a.hasAttribute('disabled')) return;
      const m = (a.getAttribute('href') || '').match(/\/vehicle\/\d+\/(\d+)\/credits/);
      if (m) out.add(+m[1]);
    });
    return out;
  }
  // Kauf-Verlauf und Vorschau (eigener Reiter)
  const KAUF = lsGet('lssbot_kaeufe', []);       // echte Käufe
  const VORSCHAU = lsGet('lssbot_vorschau', []);  // was gekauft würde
  VORSCHAU.forEach((x) => { delete x.busy; });
  const kaufTag = lsGet('lssbot_kauftag', { day: '', sum: 0 });
  const kaufHeute = () => { if (kaufTag.day !== today()) { kaufTag.day = today(); kaufTag.sum = 0; lsSet('lssbot_kauftag', kaufTag); } return kaufTag.sum; };
  const kaufRest = () => Math.max(0, (+S.kaufMaxTag || 0) > 0 ? +S.kaufMaxTag - kaufHeute() : 9e15);
  function kaufRec(list, key, e) { list.unshift(Object.assign({ t: Date.now() }, e)); if (list.length > 150) list.length = 150; lsSet(key, list); try { renderKauf(); } catch (x) {} if (list === VORSCHAU) try { tgOffer(list[0]); } catch (x) {} }
  async function buyVehicle(b, type, why, meta, force) {
    const price = +(GD.vehicleTypes[String(type)] || {}).credits || 0;
    { // Anhänger/Abrollbehälter nur kaufen, wenn an der Wache ein passendes Zugfahrzeug (z. B. WLF) steht – sonst steht er nutzlos herum
      const T = GD.vehicleTypes[String(type)] || {}; const tr = (T.tractiveVehicles || []).map(Number);
      if (!force && T.isTrailer && tr.length && lastApiVehicles && lastApiVehicles.length && !lastApiVehicles.some((v) => v.building_id === b.id && tr.includes(+v.vehicle_type))) {
        const k = b.id + '|' + type; if (!buyVehicle.noTow) buyVehicle.noTow = {};
        if (!buyVehicle.noTow[k]) { buyVehicle.noTow[k] = 1; log(`Kauf: ${tname(type)} für ${b.caption} ausgelassen – dort gibt es kein Zugfahrzeug (${tr.map(tname).join('/')})`, 'warn'); }
        return 0;
      }
    }
    if (!force && price > kaufRest()) { if (Date.now() - (buyVehicle.capLog || 0) > 3600e3) { buyVehicle.capLog = Date.now(); log(`Kauf: Tageslimit erreicht (${fmt(kaufHeute())} von ${fmt(S.kaufMaxTag)} Cr) – morgen weiter`, 'warn'); } return 0; }
    if (!S.testmodus && !(await buyableTypes(b.id)).has(+type)) { // Knopf gesperrt (Stellplatz voll, Voraussetzung fehlt) – das Spiel meldet sonst keinen Fehler
      failedBuy[b.id + ':' + type] = Date.now() + 6 * 3600e3; lsSet('lssbot_failed_buy', failedBuy);
      log(`Kauf: ${tname(type)} für ${b.caption} gerade nicht kaufbar (Knopf gesperrt) – 6 Std. Pause`, 'warn');
      return 0;
    }
    const vehCount = async () => { try { const d = P(await getText('/buildings/' + b.id)); const t = d.querySelector('#vehicle_table'); return t ? t.querySelectorAll('tbody tr').length : null; } catch (e) { return null; } }; // alle Fahrzeuge der Wache, auch auf Erweiterungs-Stellplätzen
    const before = S.testmodus ? null : await vehCount();
    log(`Kauf: ${tname(type)} für ${b.caption} (${fmt(price)} Cr) – ${why}${S.testmodus ? ' (Test)' : ''}`, 'buy');
    let ok = await act(`/buildings/${b.id}/vehicle/${b.id}/${type}/credits?building=${b.id}`);
    if (ok && before != null) { // wirklich gekauft? Fahrzeugzahl der Wache muss gestiegen sein
      await sleep(1200); let after = await vehCount();
      if (after != null && after <= before) { await sleep(3000); after = await vehCount(); } // Spiel braucht manchmal etwas länger
      if (after != null && after <= before) { ok = false; failedBuy[b.id + ':' + type] = Date.now() + 6 * 3600e3; lsSet('lssbot_failed_buy', failedBuy); log(`Kauf: ${tname(type)} für ${b.caption} vom Spiel abgelehnt – 6 Std. Pause`, 'warn'); }
    }
    if (ok) { STAT.bought++; saveStats(); if (!S.testmodus) { rep('kaeufe'); rep('kaufCredits', price); kaufHeute(); kaufTag.sum += price; lsSet('lssbot_kauftag', kaufTag); kaufRec(KAUF, 'lssbot_kaeufe', Object.assign({ typ: tname(type), wache: b.caption, bid: b.id, preis: price, grund: why }, meta || {})); } if (extOffFor(b, type)) nextExtReady = Math.min(nextExtReady, Date.now() + 5 * 60e3); }
    return ok ? price : 0;
  }

  // Kauf-Ketten: Erweiterung/Ausbaustufe gebaut → danach das eigentliche Fahrzeug kaufen und besetzen
  const KETTEN = lsGet('lssbot_ketten', []);
  const saveKetten = () => lsSet('lssbot_ketten', KETTEN.slice(0, 200));
  function addChain(b, vt, key, ext, why) {
    if (!b || !b.id || !vt) return;
    if (KETTEN.some((k) => k.bid === b.id && +k.vt === +vt)) return;
    const have = (lastApiVehicles || []).filter((v) => v.building_id === b.id && v.vehicle_type === +vt).length;
    KETTEN.unshift({ t: Date.now(), bid: b.id, wache: b.caption, vt: +vt, key: key || '', ext: ext || '', have, why: why || '' });
    saveKetten();
    log(`Kette: ${tname(vt)} für ${b.caption} vorgemerkt${ext ? ` – sobald „${ext}“ fertig ist` : ''}`, 'ok');
  }
  const chainLogged = {};
  async function chainTick(buildings, counts, state) {
    if (!KETTEN.length) return;
    const now = Date.now();
    for (const k of KETTEN.slice()) {
      if (!running || state.n >= S.maxKaeufeProDurchlauf) return;
      const b = buildings.find((x) => x.id === k.bid);
      const drop = (why) => { const i = KETTEN.indexOf(k); if (i >= 0) KETTEN.splice(i, 1); saveKetten(); if (why) log(`Kette: ${tname(k.vt)} für ${k.wache} – ${why}`, 'ok'); };
      if (!b) { drop('Wache gibt es nicht mehr oder liegt außerhalb der Realbau-Länder'); continue; }
      if (now - k.t > 30 * 864e5) { drop('nach 30 Tagen verworfen'); continue; }
      if ((counts[b.id]?.[k.vt] || 0) > (k.have || 0)) { drop('Fahrzeug ist da'); continue; }
      if (k.ext && !(b.extensions || []).some((e) => e.caption === k.ext && e.available)) continue; // Erweiterung noch im Bau
      const quiet = (msg) => { if (!(chainLogged[k.bid + ':' + k.vt] > now)) { chainLogged[k.bid + ':' + k.vt] = now + 6 * 3600e3; log(`Kette: ${tname(k.vt)} für ${k.wache} wartet – ${msg}`, 'warn'); } };
      if (!enoughStaff(b, k.vt)) { quiet('kein freies Personal'); continue; }
      const price = +(GD.vehicleTypes[String(k.vt)] || {}).credits || 0;
      if (price > state.budget) { state.pending = true; quiet('zu wenig Credits über der Reserve'); continue; }
      let info = await buyInfo(b.id, k.vt);
      if (!info.ok) {
        if (info.max === 0 && !(expanded[b.id] > now)) { // kein Stellplatz: eine Stufe ausbauen
          if (await expandBuilding(b, state, { cap: (pr) => pr <= Math.max(150000, price) && pr <= kaufRest(), meta: { grund: 'Kette: Platz für ' + tname(k.vt) } })) { await sleep(1500); info = await buyInfo(b.id, k.vt); }
        }
        if (!info.ok) { quiet(info.max === 0 ? 'kein Stellplatz frei (Ausbau nicht möglich oder zu teuer)' : training(k.vt).keys.length ? 'Ausbildung fehlt noch (läuft über „Ausbildung“)' : 'gerade nicht kaufbar'); continue; }
      }
      const spent = await buyVehicle(b, k.vt, `Kette: ${k.why || keyLabel(k.key) || 'geplant'}`, null, true);
      if (spent) { state.budget -= spent; state.n++; staffFree[b.id] = (staffFree[b.id] ?? 0) - Math.max(1, training(k.vt).min || 1); counts[b.id] = counts[b.id] || {}; counts[b.id][k.vt] = (counts[b.id][k.vt] || 0) + 1; drop(''); if (k.key) { engReset(k.key); saveEng(); } }
    }
  }
  let staffFree = {};
  // Wachen, deren Fahrzeuge mehr Mindestbesatzung brauchen, als Personal da ist
  async function understaffedBuildings(buildings) {
    const vs = lastApiVehicles && lastApiVehicles.length ? lastApiVehicles : await getJSON('/api/vehicles');
    const need = {}; vs.forEach((v) => { const t = training(v.vehicle_type); if (t.max) need[v.building_id] = (need[v.building_id] || 0) + Math.max(1, t.min || 1); });
    return buildings.filter((b) => need[b.id] && (+b.personal_count || 0) < need[b.id]);
  }
  let staffWaitLogged = 0;
  async function staffGate(buildings, what) {
    const lim = +S.rbPersonalWarten; if (!(lim > 0)) return true;
    const u = await understaffedBuildings(buildings);
    staffGate.last = u.length;
    if (u.length <= lim) return true;
    if (Date.now() - staffWaitLogged > 3600e3) { staffWaitLogged = Date.now(); log(`${what} wartet: ${u.length} Wachen haben Fahrzeuge ohne Personal (z. B. ${u.slice(0, 3).map((b) => b.caption).join(', ')}) – erst Personal, dann neue Gebäude`, 'warn'); }
    return false;
  }
  const staffLogged = new Set();
  function enoughStaff(b, vt) { // neues Fahrzeug nur, wenn die Wache Leute dafür hat
    const t = training(vt); const need = t.max ? Math.max(1, t.min || 1) : 0;
    if (!need || (staffFree[b.id] ?? 99) >= need) return true;
    if (!staffLogged.has(b.id)) { staffLogged.add(b.id); log(`Kauf: ${b.caption} hat kein freies Personal (${b.personal_count || 0} Leute) – erst Personal, dann Fahrzeuge`, 'warn'); }
    return false;
  }
  function tplPlan() {
    const tpl = json(S.vorlagen, null); if (!tpl) return null;
    const plan = {};
    Object.entries(tpl).forEach(([bName, vehicles]) => buildingTypeIds(bName).forEach((bt) => {
      plan[bt] = plan[bt] || [];
      Object.entries(vehicles).forEach(([vName, n]) => typeIdsByName(vName).slice(0, 1).forEach((vt) => plan[bt].push([vt, +n])));
    }));
    return plan;
  }
  // Wachen (der gegebenen Gebäudetypen), denen laut Vorlage noch kaufbare Fahrzeuge fehlen
  function unequipped(buildings, types) {
    const plan = tplPlan(); if (!plan) return [];
    const counts = {}; (lastApiVehicles || []).forEach((v) => { counts[v.building_id] = counts[v.building_id] || {}; counts[v.building_id][v.vehicle_type] = (counts[v.building_id][v.vehicle_type] || 0) + 1; });
    const now = Date.now();
    return buildings.filter((b) => types.includes(b.building_type) && (plan[b.building_type] || []).some(([vt, n]) => (counts[b.id]?.[vt] || 0) < n && !(failedBuy[b.id + ':' + vt] > now)));
  }
  let idleAt = {};
  async function buyByTemplate(buildings, counts, state) {
    idleAt = {}; idleVehicles(lastApiVehicles).forEach((v) => { idleAt[v.building_id + ':' + v.vehicle_type] = true; });
    const tpl = json(S.vorlagen, null);
    if (!tpl) { log('Fahrzeug-Vorlagen: ungültiges JSON', 'err'); return; }
    const plan = {};
    Object.entries(tpl).forEach(([bName, vehicles]) => {
      buildingTypeIds(bName).forEach((bt) => {
        plan[bt] = plan[bt] || [];
        Object.entries(vehicles).forEach(([vName, n]) => typeIdsByName(vName).slice(0, 1).forEach((vt) => plan[bt].push([vt, +n])));
      });
    });
    for (const b of buildings) {
      if (state.n >= S.maxKaeufeProDurchlauf || state.budget <= 0 || !running) { if (state.n >= S.maxKaeufeProDurchlauf) state.pending = true; return; }
      const wants = (plan[b.building_type] || []).filter(([vt, n]) => (counts[b.id]?.[vt] || 0) < n && !(failedBuy[b.id + ':' + vt] > Date.now()) && enoughStaff(b, vt) && !idleAt[b.id + ':' + vt]);
      if (!wants.length) continue;
      const buyable = await buyableTypes(b.id);
      for (const [vt, n] of wants) {
        let have = counts[b.id]?.[vt] || 0;
        while (have < n && state.n < S.maxKaeufeProDurchlauf) {
          const price = +(GD.vehicleTypes[String(vt)] || {}).credits || 0;
          if (!buyable.has(vt)) {
            failedBuy[b.id + ':' + vt] = Date.now() + 6 * 3600e3; lsSet('lssbot_failed_buy', failedBuy);
            if (S.wacheAusbauen) await expandBuilding(b, state);
            break;
          }
          if (price > state.budget) { state.pending = true; return; }
          if (!enoughStaff(b, vt)) break;
          const spent = await buyVehicle(b, vt, `Vorlage (${have + 1}/${n})`);
          if (!spent) break;
          staffFree[b.id] = (staffFree[b.id] ?? 0) - Math.max(1, training(vt).min || 1);
          state.budget -= spent; state.n++; have++;
          counts[b.id] = counts[b.id] || {}; counts[b.id][vt] = have;
          if (!S.testmodus) break; // nach echtem Kauf Stellplätze neu prüfen
        }
      }
    }
  }

  const expanded = lsGet('lssbot_expanded', {});
  const expandedPv = {};
  async function expandBuilding(b, state, o = {}) {
    if (expanded[b.id] > Date.now() || (o.pv && expandedPv[b.id] > Date.now())) return false;
    const d = P(await getText(`/buildings/${b.id}/expand`));
    const a = [...d.querySelectorAll('a[href*="/expand_do/credits"]')].find((x) => !x.classList.contains('disabled') && !x.hasAttribute('disabled'));
    if (o.pv) expandedPv[b.id] = Date.now() + 12 * 3600e3; // Vorschau: nicht dauerhaft sperren
    else { expanded[b.id] = Date.now() + 12 * 3600e3; lsSet('lssbot_expanded', expanded); }
    if (!a) return false;
    const price = +(a.textContent.replace(/\D/g, '') || 0);
    if (price > state.budget || (o.cap ? !o.cap(price) : price > kaufRest())) { state.pending = true; return false; }
    const autoOk = +S.bauAutoBis > 0 && price <= +S.bauAutoBis && !(o.vt && training(o.vt).keys.length); // Stellplätze für Fahrzeuge mit Ausbildungspflicht (z. B. FuStW DGL) weiter vorschlagen – da fehlt meist Personal, nicht Platz
    if (o.pv && !autoOk) return o.pv(price);
    if (o.pv) o.autoBought = true; // günstig genug: direkt bauen
    log(`Ausbau: ${b.caption} eine Stufe ausbauen (${fmt(price)} Cr) für mehr Stellplätze${S.testmodus ? ' (Test)' : ''}`, 'buy');
    if (await act(a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''))) { state.budget -= price; state.n++; if (!S.testmodus) { rep('kaeufe'); rep('kaufCredits', price); kaufHeute(); kaufTag.sum += price; lsSet('lssbot_kauftag', kaufTag); kaufRec(KAUF, 'lssbot_kaeufe', Object.assign({ typ: '🏗 Ausbaustufe (mehr Stellplätze)', wache: b.caption, bid: b.id, preis: price, bau: true }, o.meta || {})); } return true; }
    return false;
  }

  const skipTrainLog = new Set();
  const vorschauSeen = {};
  const vorschauBlock = lsGet('lssbot_vorschau_block', {}); // "Wache|Typ" -> bis wann nicht mehr vorschlagen (abgelehnt)
  async function buyBottlenecks(buildings, counts, ownedTypes, state) {
    const top = Object.entries(ENG).filter(([k, n]) => (n >= S.engpassSchwelle || (ENGB[k] || 0) >= 10) && vehForKey(k).length && !waitStaffKey(k)).sort((a, b) => engValue(b[0]) - engValue(a[0]));
    const covered = new Set();
    for (const [key] of top) {
      if (state.n >= S.maxKaeufeProDurchlauf || state.budget <= 0 || !running) return;
      if (covered.has(key) || (S.kaufVorschau && vorschauSeen[key] > Date.now())) continue; // in dieser Runde schon mit abgedeckt / schon vorgemerkt
      // bevorzugt den Typ, den du schon am häufigsten hast
      // Fahrzeuge, die ausgebildetes Personal brauchen, nur kaufen, wenn die Ausbildung aktiv ist
      // zuerst der Typ, der die meisten aktuellen Engpässe auf einmal abdeckt (HLF: Löschfahrzeug + Rüstwagen), dann der, den du am häufigsten hast
      const cover = (t) => Object.keys(ENG).filter((k) => ENG[k] > 0 && vehForKey(k).includes(t)).length;
      const types = vehForKey(key).filter((t) => !isPseudo(t) && (S.autoAusbildung || !training(t).keys.length)).sort((a, b) => cover(b) - cover(a) || (ownedTypes[b] || 0) - (ownedTypes[a] || 0));
      if (!types.length) { if (!skipTrainLog.has(key)) { skipTrainLog.add(key); log(`Engpass ${keyLabel(key)}: braucht ausgebildetes Personal – Kauf erst mit aktiver Ausbildung`, 'warn'); } continue; }
      let done = false;
      for (const vt of types) {
        const vtInfo = GD.vehicleTypes[String(vt)] || {};
        const hosts = new Set(vtInfo.possibleBuildings || []);
        const price = +vtInfo.credits || 0;
        if (!hosts.size || price > state.budget) continue;
        if (price > kaufRest() - (state.vorschau || 0)) { state.pending = true; continue; }
        // Wache nahe an den Einsätzen, wo das Fahrzeug gefehlt hat; eingeschaltete Erweiterung zuerst; wenige dieses Typs
        const center = engCenter(key);
        const km = (b) => (center && b.latitude ? haversine(+b.latitude, +b.longitude, center[0], center[1]) / 1000 : 0);
        const score = (b) => (extOffFor(b, vt) ? 1000 : 0) + km(b) + 4 * (counts[b.id]?.[vt] || 0);
        const maxKm = +S.kaufMaxKm || 0;
        const cands = buildings.filter((b) => hosts.has(b.building_type) && !(failedBuy[b.id + ':' + vt] > Date.now()) && !(vorschauBlock[b.id + '|' + tname(vt)] > Date.now()) && (!center || !maxKm || km(b) <= maxKm) && enoughStaff(b, vt))
          .sort((a, b) => score(a) - score(b)).slice(0, 8);
        for (const b of cands) {
          const buyable = await buyableTypes(b.id);
          if (!buyable.has(vt)) { failedBuy[b.id + ':' + vt] = Date.now() + 6 * 3600e3; continue; }
          const why = `Engpass ${keyLabel(key)} (${ENG[key]}× gefehlt)`;
          const meta = { km: center ? Math.round(km(b) * 10) / 10 : null, fehlt: ENG[key], entgangen: Math.round(ENGC[key] || 0), aus: extOffFor(b, vt) };
          const sameVt = Object.keys(ENG).filter((k) => vehForKey(k).includes(vt)); // ein Fahrzeug deckt alle Engpässe, die diesen Typ nehmen (z. B. GW-Bt: Betreuungshelfer + Ausstattung)
          if (S.kaufVorschau && !(+S.kaufAutoBis > 0 && price <= +S.kaufAutoBis)) { // teure Fahrzeuge warten auf „Kaufen“ im Reiter
            if (!(vorschauSeen[key] > Date.now())) {
              sameVt.forEach((k) => { vorschauSeen[k] = Date.now() + 3 * 3600e3; covered.add(k); });
              if (!VORSCHAU.some((x) => x.kind === 'fzg' && x.bid === b.id && +x.vt === +vt)) kaufRec(VORSCHAU, 'lssbot_vorschau', Object.assign({ typ: tname(vt), wache: b.caption, bid: b.id, preis: price, grund: keyLabel(key), kind: 'fzg', vt, keys: sameVt }, meta));
            }
            state.vorschau = (state.vorschau || 0) + price; state.budget -= price; state.n++; done = true;
            break;
          }
          const spent = await buyVehicle(b, vt, why, meta);
          if (spent) { state.budget -= spent; state.n++; sameVt.forEach((k) => { engReset(k); covered.add(k); }); saveEng(); renderEng(); done = true; }
          break;
        }
        lsSet('lssbot_failed_buy', failedBuy);
        if (done) break;
      }
      // Kein Fahrzeug kaufbar: passende Erweiterung, Stellplatz oder notfalls neues Gebäude
      if (!done && S.engpassAusbau && state.budget > 0) await engpassAusbau(key, types, buildings, state); // in der Vorschau nur vormerken
    }
  }

  // ================================================================== Engpass → Ausbau
  const engTried = lsGet('lssbot_eng_tried', {}); // key -> Zeitpunkt, bis zu dem nichts Neues versucht wird
  const extOf = (bt) => ((GD.buildingTypes || {})[String(bt)] || {}).extensions || [];
  const hasExt = (b, cap) => (b.extensions || []).some((e) => e.caption === cap);
  const extBusy = (b) => (b.extensions || []).some((e) => e.available === false);
  // Fahrzeugtypen, die eine Erweiterung freischaltet (LSSM; Reiterstaffel fehlt dort)
  const EXT_UNLOCK_FIX = { 'Reiterstaffel': [134, 135, 136, 137] };
  const extUnlocks = (bt, cap) => { const d = extOf(bt).find((e) => e && e.caption === cap); const u = (d && d.unlocksVehicleTypes) || []; return u.length ? u.map(Number) : (EXT_UNLOCK_FIX[cap] || []); };
  // Ist die Erweiterung, die Typ vt an Wache b freischaltet, vorhanden aber ausgeschaltet?
  const extOffFor = (b, vt) => (b.extensions || []).some((e) => e.available && e.enabled === false && extUnlocks(b.building_type, e.caption).includes(+vt));
  let nextExtReady = Date.now() + 120e3;
  // Wie viele Fahrzeuge vom Typ t hat eine Wache dieses Typs ohne jede Erweiterung, die t freischaltet? (kleinster Wert; keine solche Wache = unbekannt)
  function baseCount(buildings, byB, bt, t) {
    let min = Infinity;
    buildings.forEach((x) => {
      if (x.building_type !== bt) return;
      if ((x.extensions || []).some((o) => extUnlocks(bt, o.caption).includes(t))) return;
      const n = (byB[x.id] || []).filter((v) => +v.vehicle_type === t).length; if (n < min) min = n;
    });
    return min;
  }
  async function extReadyTick(apiVehicles) {
    if (!S.erweiterungenAktivieren || Date.now() < nextExtReady) return;
    nextExtReady = Date.now() + 30 * 60e3;
    if (!Object.keys(GD.buildingTypes || {}).length || !Object.keys(GD.vehicleTypes || {}).length) return;
    const buildings = await getJSON('/api/buildings');
    const byB = {}; (apiVehicles || []).forEach((v) => (byB[v.building_id] = byB[v.building_id] || []).push(v));
    const ready = (v) => { const t = training(v.vehicle_type); return !t.max || (v.assigned_personnel_count || 0) >= Math.max(1, t.min || 1); };
    let n = 0;
    for (const b of buildings) {
      if (!running || n >= 10) break;
      const offs = (b.extensions || []).filter((e) => e.available && e.enabled === false);
      if (!offs.length) continue;
      const vs = (byB[b.id] || []).filter(ready);
      if (!vs.length) continue;
      for (const e of offs) {
        const U = extUnlocks(b.building_type, e.caption); if (!U.length) continue;
        const allOther = new Set(extOf(b.building_type).filter((x) => x && x.caption !== e.caption).flatMap((x) => (x.unlocksVehicleTypes || []).map(Number)));
        const excl = U.filter((t) => !allOther.has(t));
        const isTrailer = (t) => !!(GD.vehicleTypes[String(t)] || {}).isTrailer;
        const needDriver = U.some((t) => !isTrailer(t)); // nur Anhänger da (z. B. Anh SwPu ohne LKW): noch nicht einsatzfähig
        let have;
        if (excl.length) have = vs.filter((v) => excl.includes(+v.vehicle_type));
        else {
          // Typ gibt es auch über andere Erweiterungen (z. B. MzGW: 1. und 2. TZ) oder ohne Erweiterung (GruKw an jeder BFE):
          // einschalten, wenn mehr Fahrzeuge da sind, als Grundausstattung + die anderen eingeschalteten Erweiterungen erklären
          const extra = U.filter((t) => {
            const base = baseCount(buildings, byB, b.building_type, t); if (!isFinite(base)) return false;
            const per = base > 0 ? base : 1;
            const others = (b.extensions || []).filter((o) => o !== e && o.available && o.enabled !== false && extUnlocks(b.building_type, o.caption).includes(t)).length;
            return vs.filter((v) => +v.vehicle_type === t).length > base + others * per;
          });
          have = vs.filter((v) => extra.includes(+v.vehicle_type));
        }
        if (!have.length || (needDriver && !have.some((v) => !isTrailer(v.vehicle_type)))) continue;
        const pg = P(await getText('/buildings/' + b.id)); // Seite statt API: die API hinkt nach dem Umschalten ein paar Sekunden hinterher
        const btn = pg.querySelector(`a[href*="/extension_ready/${e.type_id}/"]`);
        if (!btn || btn.textContent.trim() !== 'Einsatzbereit') continue; // schon an
        const what = vs.filter((v) => U.includes(+v.vehicle_type)).map((v) => tname(v.vehicle_type)).slice(0, 3).join(', ');
        log(`${b.caption}: Erweiterung „${e.caption}“ einsatzbereit geschaltet (${what} vorhanden)${S.testmodus ? ' (Test)' : ''}`, 'ok');
        await post(`/buildings/${b.id}/extension_ready/${e.type_id}/${b.id}`, [['_method', 'post'], ['authenticity_token', csrf()]]);
        n++;
        if (!S.testmodus) {
          await sleep(3000);
          const pg2 = P(await getText('/buildings/' + b.id)); const b2 = pg2.querySelector(`a[href*="/extension_ready/${e.type_id}/"]`);
          if (b2 && b2.textContent.trim() === 'Einsatzbereit') log(`${b.caption}: „${e.caption}“ ließ sich nicht einschalten`, 'warn');
        }
      }
    }
  }
  // Schwerpunkt des dichtesten Einsatz-Clusters (Radius 4 km, gewichtet nach Credits, neuere Einsätze zählen mehr)
  function engHot(key, R = 4000) {
    const L = ENGPTS[key]; if (!L || !L.length) return null;
    const nowM = Date.now() / 60000;
    const w = (p) => (p[2] || 1) * (nowM - (p[3] || nowM) < 1440 ? 1 : 0.5);
    let best = null, bw = -1;
    for (const p of L) { let s = 0; for (const q of L) if (haversine(p[0], p[1], q[0], q[1]) <= R) s += w(q); if (s > bw) { bw = s; best = p; } }
    const near = L.filter((q) => haversine(best[0], best[1], q[0], q[1]) <= R);
    const tw = near.reduce((a, q) => a + w(q), 0) || 1;
    return { c: [near.reduce((a, q) => a + q[0] * w(q), 0) / tw, near.reduce((a, q) => a + q[1] * w(q), 0) / tw], n: near.length, all: L.length, share: bw / (L.reduce((a, q) => a + w(q), 0) || 1) };
  }
  function engCenter(key) { const h = engHot(key); if (h) return h.c; const p = ENGPOS[key]; return p && p.n ? [p.la / p.n, p.lo / p.n] : null; }
  async function engpassAusbau(key, types, buildings, state) {
    if (engTried[key] > Date.now()) return false;
    const center = engCenter(key);
    const dist = (b) => (center ? haversine(b.latitude, b.longitude, center[0], center[1]) : 0);
    const label = keyLabel(key);
    const maxKm = +S.kaufMaxKm || 0;
    const near = (b) => !center || !maxKm || dist(b) <= maxKm * 1000;
    // Gibt es den Typ auch ohne Erweiterung (z. B. LF an jeder Feuerwache)? Dann fehlen Stellplätze – keine Sonder-Erweiterung bauen
    const baseType = types.some((vt) => ((GD.vehicleTypes[String(vt)] || {}).possibleBuildings || []).some((bt) => !extOf(bt).some((e) => e && (e.unlocksVehicleTypes || []).includes(vt))));
    // 1) Erweiterung an einer eigenen Wache, die das Fahrzeug freischaltet (inkl. Voraussetzungen)
    const cands = [];
    for (const vt of (baseType ? [] : types)) {
      for (const b of buildings) {
        if (!near(b)) continue;
        const ext = extOf(b.building_type); if (!ext.length || extBusy(b)) continue;
        const idx = ext.findIndex((e) => e && (e.unlocksVehicleTypes || []).includes(vt));
        if (idx < 0 || hasExt(b, ext[idx].caption)) continue;
        let target = idx;
        for (let guard = 0; guard < 4; guard++) { // fehlende Voraussetzung zuerst
          const miss = ((ext[target] || {}).requiredExtensions || []).find((r) => ext[r] && !hasExt(b, ext[r].caption));
          if (miss == null) break; target = miss;
        }
        const tt = training(vt); if (tt.max && (staffFree[b.id] ?? 99) < Math.max(1, tt.min || 1)) continue; // ohne freies Personal bringt die Erweiterung nichts
        cands.push({ b, idx: target, goal: idx, price: +ext[target].credits || 0, vt });
      }
    }
    const kmOf = (b) => (center ? Math.round(dist(b) / 100) / 10 : null);
    const pvMeta = (b) => ({ km: kmOf(b), fehlt: ENG[key], entgangen: Math.round(ENGC[key] || 0), grund: label });
    const pvRec = (typ, b, price, act) => { // Vorschau: nur vormerken
      if (vorschauBlock[b.id + '|' + typ] > Date.now()) return false;
      if (!(vorschauSeen[key] > Date.now())) { vorschauSeen[key] = Date.now() + 3 * 3600e3; if (!VORSCHAU.some((x) => (x.bid === b.id && x.typ === typ) || (act && act.kind === 'neu' && x.kind === 'neu' && (x.name === act.name || (x.lat != null && haversine(x.lat, x.lon, act.lat, act.lon) < 300))))) kaufRec(VORSCHAU, 'lssbot_vorschau', Object.assign({ typ, wache: b.caption, bid: b.id, preis: price, bau: true, keys: [key] }, pvMeta(b), act || {})); }
      state.vorschau = (state.vorschau || 0) + price; state.budget -= price; state.n++;
      return true;
    };
    const capOk = (price) => price <= kaufRest() - (state.vorschau || 0);
    cands.sort((x, y) => (dist(x.b) / 1000 + x.price / 5000) - (dist(y.b) / 1000 + y.price / 5000)); // nah am Engpass, günstig (25.000 Cr ≈ 5 km)
    for (const c of cands.slice(0, 4)) {
      if (c.price > state.budget || !capOk(c.price)) { state.pending = true; return false; }
      const d = P(await getText('/buildings/' + c.b.id));
      const a = [...d.querySelectorAll('a[href*="/extension/credits/"]')].find((x) => +((x.getAttribute('href').match(/extension\/credits\/(\d+)/) || [])[1]) === c.idx && !x.classList.contains('disabled') && !x.hasAttribute('disabled'));
      if (!a) continue;
      const ext = extOf(c.b.building_type);
      const what = c.idx === c.goal ? ext[c.idx].caption : `${ext[c.idx].caption} (Voraussetzung für ${ext[c.goal].caption})`;
      if (S.kaufVorschau && !(+S.bauAutoBis > 0 && c.price <= +S.bauAutoBis)) { if (pvRec('🏗 ' + what, c.b, c.price, { kind: 'erw', idx: c.idx, vt: c.idx === c.goal ? c.vt : null, ext: ext[c.idx].caption }) === false) continue; return true; }
      log(`Engpass ${label}: baue ${what} an ${c.b.caption} (${fmt(c.price)} Cr)${S.testmodus ? ' (Test)' : ''}`, 'buy');
      if (await post(a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), [['_method', 'post'], ['authenticity_token', csrf()]])) {
        state.budget -= c.price; state.n++;
        if (!S.testmodus) { rep('bauten'); rep('kaufCredits', c.price); kaufHeute(); kaufTag.sum += c.price; lsSet('lssbot_kauftag', kaufTag); kaufRec(KAUF, 'lssbot_kaeufe', Object.assign({ typ: '🏗 ' + what, wache: c.b.caption, bid: c.b.id, preis: c.price, bau: true }, pvMeta(c.b))); }
        engTried[key] = Date.now() + 2 * 3600e3; lsSet('lssbot_eng_tried', engTried);
        if (c.idx === c.goal && !S.testmodus) addChain(c.b, c.vt, key, ext[c.idx].caption, label);
        notify('🏗️ Engpass-Ausbau', `${what} an ${c.b.caption} für ${label}`);
        return true;
      }
    }
    // 2) Gebäude kann das Fahrzeug schon, aber kein Stellplatz frei: eine Stufe ausbauen
    {
      const fits = (b, vt) => {
        const vi = GD.vehicleTypes[String(vt)] || {}; if (!(vi.possibleBuildings || []).includes(b.building_type)) return false;
        const ext = extOf(b.building_type); const i = ext.findIndex((e) => e && (e.unlocksVehicleTypes || []).includes(vt));
        if (!(i < 0 || hasExt(b, ext[i].caption))) return false; // braucht eine Erweiterung (z. B. RTW → Rettungsdienst), die fehlt
        if (i >= 0 && (ext[i].parkingLotReservations || []).some((r) => (r || []).includes(+vt))) return false; // Stellplatz kommt nur über die Erweiterung (z. B. FuStW DGL) – eine Ausbaustufe hilft nicht
        const tt = training(vt); return !tt.max || (staffFree[b.id] ?? 99) >= Math.max(1, tt.min || 1); // freies Personal für das Fahrzeug
      };
      const hosts = buildings.filter((b) => types.some((vt) => fits(b, vt)) && near(b)).sort((x, y) => dist(x) - dist(y));
      for (const b of hosts.slice(0, 3)) {
        const vt = types.find((t) => fits(b, t) && !training(t).keys.length) || types.find((t) => fits(b, t)); // ohne Ausbildungspflicht zuerst (RTW statt NAW) – dann darf der Bot die Stufe selbst bauen
        const eo = { pv: S.kaufVorschau ? (price) => pvRec('🏗 Ausbaustufe (mehr Stellplätze)', b, price, { kind: 'stufe', vt }) : null, cap: capOk, meta: pvMeta(b), vt };
        if (await expandBuilding(b, state, eo)) {
          if (!S.kaufVorschau || eo.autoBought) {
            engTried[key] = Date.now() + 2 * 3600e3; lsSet('lssbot_eng_tried', engTried);
            delete failedBuy[b.id + ':' + vt]; lsSet('lssbot_failed_buy', failedBuy);
            if (!S.testmodus) { await sleep(1500); if ((await buyableTypes(b.id)).has(vt) && await buyVehicle(b, vt, `Engpass ${label} (nach Ausbau)`, pvMeta(b))) { engReset(key); saveEng(); renderEng(); } else addChain(b, vt, key, '', label); }
          }
          return true;
        }
      }
    }
    // 3) Neues Gebäude – nur wenn eingeschaltet und die entgangenen Credits den Preis decken
    if (S.engpassNeubau && center) {
      for (const vt of types) {
        for (const bt of (GD.vehicleTypes[String(vt)] || {}).possibleBuildings || []) {
          const ext = extOf(bt); const i = ext.findIndex((e) => e && (e.unlocksVehicleTypes || []).includes(vt));
          if (i >= 0) continue; // braucht zusätzlich eine Erweiterung – erst bestehende Gebäude ausbauen
          const form = await rbPrices(); const pr = form.prices[bt];
          if (!pr || !pr.price) continue;
          if ((ENGC[key] || 0) < pr.price) { if (engTried[key + '|nb'] !== pr.price) { engTried[key + '|nb'] = pr.price; log(`Engpass ${label}: neues Gebäude (${fmt(pr.price)} Cr) lohnt sich erst, wenn ${fmt(pr.price)} Cr entgangen sind – bisher ${fmt(ENGC[key] || 0)}`, 'warn'); } continue; }
          if (pr.price > state.budget || !capOk(pr.price)) { state.pending = true; return false; }
          if (!(await staffGate(buildings, 'Engpass-Neubau'))) return false;
          if (gebiet().length) { const st = await stateAt(center[0], center[1]); if (st && st !== 'DE-?' && !gebiet().includes(st)) { engTried[key] = Date.now() + 24 * 3600e3; lsSet('lssbot_eng_tried', engTried); log(`Engpass ${label}: Neubau wäre in ${st} – außerhalb der Realbau-Länder, übersprungen`, 'warn'); return false; } }
          // Realbau: statt eines Punkts mitten zwischen den Einsätzen den nächsten ECHTEN, noch fehlenden Standort dieser Wachenart nehmen
          let at = center, realName = '';
          const rk = Object.keys(RB_KINDS).find((k) => RB_KINDS[k].have.includes(bt));
          if (S.realbauAktiv || (S.rbSel || []).length) {
            const real = rk ? (S.rbSel || []).flatMap((c) => { const cc = rbCache(c); return cc && cc.items ? cc.items.filter((it) => it.k === rk) : []; }) : [];
            const open = rbMissing(real.map((it) => it), buildings).filter((it) => it.k === rk).map((it) => [it, haversine(it.lat, it.lon, center[0], center[1])]).sort((x, y) => x[1] - y[1]);
            if (!open.length || open[0][1] > 40000) {
              if (engTried[key + '|real'] !== bt) { engTried[key + '|real'] = bt; log(`Engpass ${label}: kein echter ${(GD.buildingTypes[String(bt)] || {}).caption || 'Standort'} in der Nähe frei – kein Neubau (nur Realbau-Standorte)`, 'warn'); }
              continue;
            }
            at = [open[0][0].lat, open[0][0].lon]; realName = open[0][0].name || '';
          }
          const addr = (await getText(`/reverse_address?latitude=${at[0]}&longitude=${at[1]}`)).trim();
          const city = (addr.split(',')[1] || '').replace(/^\s*\d{5}\s*/, '').trim();
          const name = (realName || `${(GD.buildingTypes[String(bt)] || {}).caption || 'Wache'} ${city}`).trim().slice(0, 40);
          const ls = buildings.filter((b) => b.building_type === 7).sort((x, y) => haversine(x.latitude, x.longitude, at[0], at[1]) - haversine(y.latitude, y.longitude, at[0], at[1]))[0];
          if (S.kaufVorschau) { const near = buildings.slice().sort((x, y) => dist(x) - dist(y))[0] || { caption: '?', id: 0 }; return pvRec('🏗 Neues Gebäude: ' + name, { caption: 'nahe ' + near.caption, id: near.id, latitude: at[0], longitude: at[1] }, pr.price, { kind: 'neu', bt, lat: +at[0].toFixed(6), lon: +at[1].toFixed(6), name, ls: ls ? ls.id : null }); }
          log(`Engpass ${label}: baue neues Gebäude „${name}“ (${fmt(pr.price)} Cr) – entgangen: ${fmt(ENGC[key])} Cr${S.testmodus ? ' (Test)' : ''}`, 'buy');
          engTried[key] = Date.now() + 24 * 3600e3; lsSet('lssbot_eng_tried', engTried);
          if (S.testmodus) return true;
          const nb = await rbBuild(bt, +at[0].toFixed(6), +at[1].toFixed(6), name, ls ? ls.id : null, form);
          if (nb) { state.budget -= pr.price; state.n++; rep('bauten'); rep('kaufCredits', pr.price); kaufHeute(); kaufTag.sum += pr.price; lsSet('lssbot_kauftag', kaufTag); kaufRec(KAUF, 'lssbot_kaeufe', { typ: '🏗 Neues Gebäude: ' + name, wache: name, bid: 0, preis: pr.price, bau: true, grund: label, entgangen: Math.round(ENGC[key] || 0) }); notify('🏗️ Engpass-Neubau', `${name} für ${label}`); return true; }
          log(`Engpass ${label}: Neubau fehlgeschlagen`, 'err');
          return false;
        }
      }
    }
    engTried[key] = Date.now() + 3600e3; lsSet('lssbot_eng_tried', engTried); // in einer Stunde erneut prüfen
    return false;
  }

  async function buildExtensions(buildings, state) {
    const owned = new Set(), busy = new Set(), byType = {};
    buildings.forEach((b) => {
      (b.extensions || []).forEach((e) => { owned.add(b.building_type + '|' + e.caption); if (!e.available) busy.add(b.id); });
      (byType[b.building_type] = byType[b.building_type] || []).push(b);
    });
    const offersOf = async (id) => {
      const d = P(await getText('/buildings/' + id));
      return [...d.querySelectorAll('a[href*="/extension/credits/"]')].map((a) => ({
        name: ((a.closest('tr') || {}).querySelector?.('td')?.innerText || '').trim().split('\n')[0].trim(),
        price: +(a.textContent.replace(/\D/g, '') || 0), href: a.getAttribute('href'), disabled: a.classList.contains('disabled'),
      }));
    };
    const wanted = [], seen = new Set();
    for (const [bt, list] of Object.entries(byType)) {
      const probe = list.reduce((a, b) => ((a.extensions || []).length <= (b.extensions || []).length ? a : b));
      for (const o of await offersOf(probe.id)) {
        const k = bt + '|' + o.name; if (owned.has(k) || seen.has(k) || !o.name) continue;
        seen.add(k); wanted.push({ bt, name: o.name, price: o.price });
      }
    }
    wanted.sort((a, b) => a.price - b.price);
    for (const w of wanted) {
      if (w.price > state.budget || !running) continue;
      for (const b of byType[w.bt]) {
        if (busy.has(b.id)) continue;
        const o = (await offersOf(b.id)).find((x) => x.name === w.name && !x.disabled);
        if (!o) continue;
        log(`Ausbau: ${w.name} an ${b.caption} (${fmt(w.price)} Cr)${S.testmodus ? ' (Test)' : ''}`, 'buy');
        if (await post(o.href, [['_method', 'post'], ['authenticity_token', csrf()]])) { state.budget -= w.price; busy.add(b.id); }
        break;
      }
    }
  }

  let engSaveLogged = 0;
  // Bundesland eines Punkts über die Postleitzahl der Spiel-Adresse (einmal je Gebäude, gespeichert)
  // Bundesland je Wache (Zwischenspeicher). Version 2: alte Einträge stammen aus einer fehlerhaften PLZ-Zuordnung (Hamburg als MV/NI) – verwerfen
  if (lsGet('lssbot_bstate_v', 1) !== 2) { lsSet('lssbot_bstate', {}); lsSet('lssbot_bstate_v', 2); }
  const bState = lsGet('lssbot_bstate', {});
  function plzState(p) {
    p = +p; if (!p) return '';
    if ((p >= 20000 && p <= 21149) || (p >= 22000 && p <= 22769) || p === 27499) return 'DE-HH';
    if ((p >= 21465 && p <= 21529 && p !== 21522) || (p >= 22801 && p <= 22999) || (p >= 23000 && p <= 23919) || (p >= 24000 && p <= 25999)) return 'DE-SH'; // 21465-21529: Reinbek, Glinde, Geesthacht, Schwarzenbek, Lauenburg
    if ((p >= 17000 && p <= 19999) || (p >= 23920 && p <= 23999)) return 'DE-MV';
    if ((p >= 27500 && p <= 28779) || (p >= 28195 && p <= 28779)) return 'DE-HB';
    if ((p >= 21150 && p <= 21999) || (p >= 26000 && p <= 31999) || (p >= 37000 && p <= 38999) || (p >= 48400 && p <= 49999)) return 'DE-NI';
    return 'DE-?';
  }
  async function stateAt(lat, lon) { const a = (await getText(`/reverse_address?latitude=${lat}&longitude=${lon}`)).trim(); return plzState((a.match(/\b(\d{5})\b/) || [])[1]); }
  async function allowedBuildings(buildings) {
    const G = gebiet(); if (!G.length) return buildings;
    let lookups = 0;
    for (const b of buildings) { if (bState[b.id] == null && lookups < 25) { lookups++; try { bState[b.id] = await stateAt(b.latitude, b.longitude); } catch (e) {} } }
    if (lookups) lsSet('lssbot_bstate', bState);
    return buildings.filter((b) => !bState[b.id] || bState[b.id] === 'DE-?' || G.includes(bState[b.id]));
  }
  async function shopping(apiVehicles) {
    const state = { budget: await budget(), n: 0, pending: false };
    shopPending = false;
    if (state.budget <= 0) { shopPending = !!S.fahrzeugkauf; return; }
    const buildings = await allowedBuildings(await getJSON('/api/buildings')); // nur Wachen in den Realbau-Ländern bekommen Käufe/Ausbauten
    const counts = {}, ownedTypes = {};
    apiVehicles.forEach((v) => { counts[v.building_id] = counts[v.building_id] || {}; counts[v.building_id][v.vehicle_type] = (counts[v.building_id][v.vehicle_type] || 0) + 1; ownedTypes[v.vehicle_type] = (ownedTypes[v.vehicle_type] || 0) + 1; });
    // Freies Personal je Wache: Personal minus das, was die vorhandenen Fahrzeuge mindestens brauchen
    staffFree = {};
    const used = {}; apiVehicles.forEach((v) => { const t = training(v.vehicle_type); if (!t.max) return; used[v.building_id] = (used[v.building_id] || 0) + Math.max(v.assigned_personnel_count || 0, t.min || 1); });
    buildings.forEach((b) => { staffFree[b.id] = (+b.personal_count || 0) - (used[b.id] || 0); });
    try { engNearUpdate(buildings); renderEng(); } catch (e) {}
    try { await chainTick(buildings, counts, state); } catch (e) { log('Fehler (Kette): ' + e.message, 'err'); }
    if (S.engpassKauf) await buyBottlenecks(buildings, counts, ownedTypes, state);
    // Engpässe haben Vorrang: wartet ein Engpass-Kauf/-Ausbau auf Geld, wird für Vorlage und allgemeine Erweiterungen nichts ausgegeben
    if (state.pending && S.engpassKauf) {
      if (Date.now() - engSaveLogged > 3600e3) { engSaveLogged = Date.now(); log('Einkauf: spare für Engpässe – Vorlage-Käufe und allgemeine Erweiterungen warten', 'warn'); }
    } else {
      if (S.fahrzeugkauf) await buyByTemplate(buildings, counts, state);
      if (S.ausbau) await buildExtensions(buildings, state);
    }
    shopPending = state.pending;
  }

  // ================================================================== Realbau
  const LAENDER = {
    'DE-BW': 'Baden-Württemberg', 'DE-BY': 'Bayern', 'DE-BE': 'Berlin', 'DE-BB': 'Brandenburg', 'DE-HB': 'Bremen', 'DE-HH': 'Hamburg',
    'DE-HE': 'Hessen', 'DE-MV': 'Mecklenburg-Vorpommern', 'DE-NI': 'Niedersachsen', 'DE-NW': 'Nordrhein-Westfalen', 'DE-RP': 'Rheinland-Pfalz',
    'DE-SL': 'Saarland', 'DE-SN': 'Sachsen', 'DE-ST': 'Sachsen-Anhalt', 'DE-SH': 'Schleswig-Holstein', 'DE-TH': 'Thüringen',
  };
  // OSM-Kategorie -> eigene Gebäudetypen (Abgleich) und zu bauender Typ
  const RB_KINDS = {
    fw: { label: 'Feuerwache', tag: '["amenity"="fire_station"]', have: [0, 18], build: () => (S.rbKlein ? 18 : 0), on: () => S.rbFw },
    rw: { label: 'Rettungswache', tags: ['["emergency"="ambulance_station"]', '["amenity"="fire_station"]["name"~"Rettungswache|Rettungsdienst",i]'], have: [2, 20], build: () => (S.rbKlein ? 20 : 2), on: () => S.rbRw },
    pol: { label: 'Polizeiwache', tag: '["amenity"="police"]', have: [6, 19], build: () => (S.rbKlein ? 19 : 6), on: () => S.rbPol },
    kh: { label: 'Krankenhaus', tag: '["amenity"="hospital"]', have: [4], build: () => 4, on: () => S.rbKh },
    // Sonderwachen: OSM ist hier uneinheitlich getaggt – mehrere Abfragen, Gebäudetyp über den Namen im Spiel
    thw: { label: 'THW-Ortsverband', tags: ['["emergency_service"="technical"]', '["name"~"^(THW|Technisches Hilfswerk)"]["highway"!~"."]'], get have() { return btIds(/^THW$|Technisches Hilfswerk|^THW[- ]?Ortsverband/i, [9]); }, build: () => btIds(/^THW$|Technisches Hilfswerk|^THW[- ]?Ortsverband/i, [9])[0], on: () => S.rbThw },
    rth: { label: 'Rettungshubschrauber-Station', tags: ['["emergency"="air_rescue_service"]', '["name"~"^Christoph [0-9]+"]'], get have() { return btIds(/Rettungshubschrauber/i, [5]); }, build: () => btIds(/Rettungshubschrauber/i, [5])[0], on: () => S.rbRth },
    wr: { label: 'Wasserrettung', tags: ['["emergency"="water_rescue"]', '["name"~"DLRG|Wasserwacht"]["highway"!~"."]'], get have() { return btIds(/^Wasserrettung/i, [15]); }, build: () => btIds(/^Wasserrettung/i, [15])[0], on: () => S.rbWr },
  };
  const RB_KINDS_V = 'v2961:' + Object.entries(RB_KINDS).map(([k, v]) => k + '=' + (v.tags || [v.tag]).join('|')).join(','); // ändern sich Arten oder Abfragen, werden die Standorte neu geladen
  // Abgleich-Radius: 0 hieße „eigene Wache nie wiedererkennen“ → der Bot hielte jeden Standort für fehlend und baut doppelt
  const rbRad = () => Math.max(150, +S.rbRadius || 0);
  // Gebäudetyp-IDs über den Namen im Spiel finden (falls die Nummern abweichen)
  function btIds(re, fb) { const ids = Object.entries(GD.buildingTypes || {}).filter(([, v]) => re.test((v && v.caption) || '')).map(([k]) => +k); return ids.length ? ids : fb; }
  const CAPITALS = {
    'DE-SH': [54.3233, 10.1228], 'DE-HH': [53.5511, 9.9937], 'DE-NI': [52.3759, 9.732], 'DE-HB': [53.0793, 8.8017], 'DE-MV': [53.6355, 11.4012],
    'DE-BE': [52.52, 13.405], 'DE-BB': [52.3906, 13.0645], 'DE-ST': [52.1205, 11.6276], 'DE-NW': [51.2277, 6.7735], 'DE-HE': [50.0782, 8.2398],
    'DE-TH': [50.9848, 11.0299], 'DE-SN': [51.0504, 13.7373], 'DE-RP': [49.9929, 8.2473], 'DE-SL': [49.2402, 6.9969], 'DE-BW': [48.7758, 9.1829], 'DE-BY': [48.1351, 11.582],
  };
  const rbLs = gmGet('rb_ls', {});                    // code -> Leitstellen-Gebäude-ID
  const rbReassigned = new Set(gmGet('rb_reassigned', []));
  const rbStatus = gmGet('rb_status', {});           // code -> {status, built, total}
  const rbLog = gmGet('rb_log', []);                  // [{t, land, typ, name, kosten}]
  const rbLoading = {};
  const rbBusy = (c) => !!rbLoading[c] && Date.now() - rbLoading[c] < 15 * 60e3; // hängt ein Laden länger als 15 Min., gilt es als abgebrochen
  // Warum baut der Realbau gerade nicht? (wird im Realbau-Bereich und in der Diagnose angezeigt)
  let rbWhy = { t: 0, msg: '' }, rbLastRun = 0;
  const rbNote = (msg) => { const ch = rbWhy.msg !== msg; rbWhy = { t: Date.now(), msg }; if (ch) renderRealbau(); };
  const rbSkip = new Set(gmGet('rb_skip', []));       // dauerhaft fehlgeschlagene Standorte
  const rbTestSkip = new Set();                        // im Testmodus schon „gebaute“
  let lastRb = 0, rbWaitLogged = '', rbBuildingsCache = null;
  const saveRb = () => { gmSet('rb_ls', rbLs); gmSet('rb_reassigned', [...rbReassigned].slice(-20000)); gmSet('rb_status', rbStatus); gmSet('rb_log', rbLog.slice(-500)); gmSet('rb_skip', [...rbSkip].slice(-5000)); };
  const st = (code) => (rbStatus[code] = rbStatus[code] || { status: 'offen', built: 0, total: null });

  function haversine(a, b, c, d) {
    const R = 6371000, toR = Math.PI / 180;
    const dLat = (c - a) * toR, dLon = (d - b) * toR;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a * toR) * Math.cos(c * toR) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  const rbMem = {}; // Standorte auch im Arbeitsspeicher (falls der Browser-Speicher voll ist, z. B. iPad)
  const rbCache = (code) => rbMem['rb_osm_' + code] || gmGet('rb_osm_' + code, null);
  async function rbLoadState(code, force) {
    const key = 'rb_osm_' + code;
    if (!force) { const c = rbCache(code); if (c && c.items && c.kinds === RB_KINDS_V) return c.items; }
    if (rbBusy(code)) return null;
    rbLoading[code] = Date.now(); renderRealbau();
    log(`Realbau: lade Standorte für ${LAENDER[code]} …`, 'buy');
    try {
      const items = [];
      for (const [k, kind] of Object.entries(RB_KINDS)) {
        for (const tag of (kind.tags || [kind.tag])) {
          const q = `[out:json][timeout:300];area["ISO3166-2"="${code}"]["admin_level"="4"]->.a;nwr${tag}(area.a);out center tags qt;`;
          let j = {}; try { j = await overpass(q); } catch (e) { if (!kind.tags) throw e; log(`Realbau: ${kind.label} (${LAENDER[code]}) – Abfrage fehlgeschlagen, übersprungen`, 'warn'); }
          (j.elements || []).forEach((e) => {
            const lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon; if (lat == null) return;
            const t = e.tags || {};
            const it = { id: e.type[0] + e.id, k, lat: +lat.toFixed(6), lon: +lon.toFixed(6), name: (t.name || '').trim(), city: (t['addr:city'] || t['addr:suburb'] || '').trim() };
            if (items.some((x) => x.k === k && (x.id === it.id || (Math.abs(x.lat - it.lat) < 0.01 && haversine(x.lat, x.lon, it.lat, it.lon) < 200)))) return; // dieselbe Wache doppelt (Punkt + Gebäude)
            items.push(it);
          });
          await sleep(2000);
        }
      }
      rbMem[key] = { t: Date.now(), items, kinds: RB_KINDS_V };
      gmSet(key, rbMem[key]);
      const cnt = {}; items.forEach((i) => { cnt[i.k] = (cnt[i.k] || 0) + 1; });
      log(`Realbau: ${LAENDER[code]} – ${items.length} Standorte (${Object.entries(cnt).map(([k, n]) => n + ' ' + RB_KINDS[k].label).join(', ')})`, 'buy');
      return items;
    } catch (e) {
      log(`Realbau: Standorte für ${LAENDER[code]} konnten nicht geladen werden – ${e.message}`, 'err');
      return null;
    } finally { rbLoading[code] = false; renderRealbau(); }
  }

  function rbMissing(items, buildings) {
    const own = buildings.map((b) => [b.building_type, b.latitude, b.longitude]);
    return items.filter((it) => {
      const kind = RB_KINDS[it.k]; if (!kind || !kind.on()) return false;
      if (rbSkip.has(it.id) || rbTestSkip.has(it.id)) return false;
      return !own.some(([t, la, lo]) => kind.have.includes(t) && Math.abs(la - it.lat) < 0.02 && haversine(la, lo, it.lat, it.lon) <= rbRad());
    });
  }

  async function rbPrices() {
    const d = P(await getText('/buildings/new'));
    const form = [...d.querySelectorAll('form')].find((x) => /\/buildings$/.test(x.getAttribute('action') || ''));
    const prices = {};
    d.querySelectorAll('[id^="purchase_btns_"]').forEach((g) => {
      const t = +g.id.replace('purchase_btns_', '');
      const b = [...g.querySelectorAll('input[type=submit],button')].find((x) => /Credits/.test(x.value || x.textContent));
      if (b) prices[t] = { value: b.value || b.textContent.trim(), price: +((b.value || b.textContent).replace(/\D/g, '') || 0) };
    });
    // Startfahrzeug: lieber ein HLF (zählt als Löschfahrzeug UND Rüstwagen) als das erste LF in der Liste
    const firstOpt = (name) => { const os = [...(form?.querySelectorAll(`select[name="${name}"] option`) || [])].filter((x) => x.value !== '' && x.value.trim() !== ''); const o = os.find((x) => /^\s*HLF 20\b/.test(x.textContent)) || os.find((x) => /HLF/.test(x.textContent)) || os[0]; return o ? o.value : ''; };
    return { prices, token: form?.querySelector('input[name=authenticity_token]')?.value || csrf(), sv: firstOpt('building[start_vehicle_feuerwache]'), svk: firstOpt('building[start_vehicle_feuerwache_kleinwache]') };
  }

  // Anzahl Ausbildungen einer Person (Checkbox-Attribute mit „true“)
  function nTrain(c) { let n = 0; for (const a of c.attributes) if (a.value === 'true') n++; return n; }
  // Nach dem Bauen: das Spiel trägt neue Gebäude verzögert in /api/buildings ein – bis ~15 s nachsehen (Typ + Ort oder Name)
  async function rbWaitBuilt(types, lat, lon, name) {
    for (let i = 0; i < 12; i++) { // bis ~30 s: das Spiel trägt neue Gebäude teils sehr spät in /api/buildings ein
      await sleep(i ? 2500 : 1500);
      const after = await getJSON('/api/buildings');
      const nb = after.find((b) => types.includes(b.building_type) && (haversine(b.latitude, b.longitude, lat, lon) < 80 || (name && b.caption === name)));
      if (nb) return nb;
    }
    return null;
  }
  // gerade ausgegebene Credits: der Kontostand im Spiel hinkt nach – sonst wird die Reserve beim schnellen Bauen unterschritten
  let rbPend = { amt: 0, until: 0 };
  const rbSpent = (amt) => { const now = Date.now(); rbPend = { amt: (now < rbPend.until ? rbPend.amt : 0) + (+amt || 0), until: now + 180e3 }; };
  const rbCreditsNow = async () => (await getJSON('/api/credits')).credits_user_current - (Date.now() < rbPend.until ? rbPend.amt : 0);
  async function rbBuild(btype, lat, lon, name, lsId, form) {
    const addr = (await getText(`/reverse_address?latitude=${lat}&longitude=${lon}`)).trim().slice(0, 120);
    const pr = form.prices[btype];
    const pairs = [
      ['utf8', '✓'], ['authenticity_token', form.token],
      ['building[building_type]', String(btype)], ['building[name]', name],
      ['building[latitude]', String(lat)], ['building[longitude]', String(lon)],
      ['build_with_coins', ''], ['build_as_alliance', ''],
      ['building[address]', addr], ['building[leitstelle_building_id]', lsId ? String(lsId) : ''],
    ];
    if (btype === 0) pairs.push(['building[start_vehicle_feuerwache]', form.sv]);
    if (btype === 18) pairs.push(['building[start_vehicle_feuerwache_kleinwache]', form.svk]);
    pairs.push(['commit', pr.value]); // immer der Credits-Button, nie Coins
    await post('/buildings', pairs);
    rbSpent(pr && pr.price);
    return rbWaitBuilt([btype], lat, lon, name);
  }

  async function rbEnsureLeitstelle(code, buildings, form, credits) {
    const own = buildings.filter((b) => b.building_type === 7);
    if (rbLs[code] && own.some((b) => b.id === rbLs[code])) return rbLs[code];
    const land = LAENDER[code].toLowerCase();
    const byName = own.find((b) => (b.caption || '').toLowerCase().includes(land));
    if (byName) { rbLs[code] = byName.id; saveRb(); log(`Realbau: ${byName.caption} ist die Leitstelle für ${LAENDER[code]}`, 'buy'); return byName.id; }
    if (!S.rbLeitstellen) return null;
    const pr = form.prices[7];
    if (!pr) return null;
    if (credits - pr.price < S.rbReserve) return 'wait';
    const [lat, lon] = CAPITALS[code];
    const name = `Leitstelle ${LAENDER[code]}`.slice(0, 40);
    if (S.testmodus) { log(`Realbau (Test): würde „${name}“ bauen – ${fmt(pr.price)} Cr`, 'buy'); rbLog.push({ test: true, t: new Date().toLocaleString('de-DE'), land: LAENDER[code], typ: 'Leitstelle', name, kosten: pr.price }); renderRealbau(); return 'test'; }
    const nb = await rbBuild(7, lat, lon, name, null, form);
    if (nb) {
      rbLs[code] = nb.id; saveRb();
      rbLog.push({ t: new Date().toLocaleString('de-DE'), land: LAENDER[code], typ: 'Leitstelle', name, kosten: pr.price }); renderRealbau();
      log(`Realbau: „${name}“ gebaut – ${fmt(pr.price)} Cr`, 'buy');
      return 'built';
    }
    log(`Realbau: Leitstelle für ${LAENDER[code]} konnte nicht gebaut werden`, 'err');
    return null;
  }

  async function rbReassign(building, lsId) {
    const d = P(await getText(`/buildings/${building.id}/edit`));
    const f = [...d.querySelectorAll('form')].find((x) => /\/buildings\/\d+$/.test(x.getAttribute('action') || ''));
    if (!f) return false;
    const pairs = [];
    f.querySelectorAll('input,select,textarea').forEach((i) => {
      if (!i.name || i.type === 'file' || i.type === 'submit') return;
      if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return;
      if (i.name === 'building[leitstelle_building_id]') return;
      pairs.push([i.name, i.value]);
    });
    pairs.push(['building[leitstelle_building_id]', String(lsId)]);
    const c = f.querySelector('[type=submit][name=commit]'); if (c) pairs.push(['commit', c.value]);
    return post(f.getAttribute('action'), pairs);
  }

  async function realbauTick() {
    if (!S.realbauAktiv || Date.now() - lastRb < Math.max(5, S.rbPauseS) * 1000) return;
    lastRb = Date.now(); rbLastRun = Date.now();
    const order = S.rbOrder.filter((c) => S.rbSel.includes(c));
    // neue Wachenarten (THW, RTH, Wasserrettung): schon fertige Länder wieder öffnen und Standorte neu laden
    order.forEach((c) => { const cc = rbCache(c); if (st(c).status === 'fertig' && (!cc || cc.kinds !== RB_KINDS_V)) { st(c).status = 'offen'; st(c).total = null; saveRb(); } });
    const code = order.find((c) => st(c).status !== 'fertig');
    if (!order.length) return;
    if (!code) {
      log('Realbau abgeschlossen – alle ausgewählten Bundesländer sind fertig.', 'ok');
      S.realbauAktiv = false; save(); syncFields(); renderRealbau(); showBanner('Realbau abgeschlossen: alle ausgewählten Bundesländer sind fertig gebaut.');
      notify('🏗️ Realbau abgeschlossen', 'Alle ausgewählten Bundesländer sind fertig gebaut.');
      return;
    }
    const cached = rbCache(code);
    if (!cached || !cached.items || cached.kinds !== RB_KINDS_V) { rbNote(`lädt Standorte für ${LAENDER[code]}`); if (!rbBusy(code)) rbLoadState(code, true); return; } // lädt im Hintergrund
    const items = cached.items;
    const buildings = await getJSON('/api/buildings');
    const missing = rbMissing(items, buildings);
    const s = st(code);
    if (s.total == null || s.status === 'offen') { s.total = s.built + missing.length; s.status = 'arbeit'; saveRb(); renderRealbau(); }
    if (!missing.length) {
      s.status = 'fertig'; saveRb(); renderRealbau();
      log(`Realbau: ${LAENDER[code]} ist fertig (${s.built} gebaut).`, 'ok');
      notify('🏗️ Realbau', `${LAENDER[code]} ist fertig – ${s.built} Gebäude gebaut.`);
      lastRb = 0; // direkt mit dem nächsten Land weiter
      return;
    }
    // Aufbau-Modus (neues Konto): Feuer-, Rettungs- und Polizeiwachen abwechselnd; nach jedem Block erst ausstatten
    let pool = missing;
    if (S.aufbauModus) {
      const ORD = ['fw', 'rw', 'pol', 'thw', 'rth', 'wr'];
      const kinds = ORD.filter((k) => RB_KINDS[k].on() && missing.some((it) => it.k === k));
      if (kinds.length) {
        const cnt = {}; kinds.forEach((k) => { cnt[k] = buildings.filter((b) => RB_KINDS[k].have.includes(b.building_type)).length; });
        const block = Math.max(1, +S.aufbauBlock || 5);
        const minC = Math.min(...kinds.map((k) => cnt[k]));
        let runde = lsGet('lssbot_aufbau_runde', 1);
        if (minC >= block * runde) {
          const types = kinds.flatMap((k) => RB_KINDS[k].have);
          const open = S.fahrzeugkauf ? unequipped(buildings, types) : [];
          let since = lsGet('lssbot_aufbau_seit', 0); if (!since) { since = Date.now(); lsSet('lssbot_aufbau_seit', since); }
          if (open.length && Date.now() - since < (+S.aufbauMaxWarteStd || 12) * 3600e3) {
            const msg = `Aufbau: ${kinds.map((k) => cnt[k] + ' ' + RB_KINDS[k].label.replace('wache', 'w.')).join(', ')} – erst Fahrzeuge für ${open.length} Wache${open.length > 1 ? 'n' : ''} (z. B. ${open.slice(0, 2).map((b) => b.caption).join(', ')}), dann der nächste Block`;
            if (rbWaitLogged !== 'aufbau' + open.length) { rbWaitLogged = 'aufbau' + open.length; log(msg, 'warn'); }
            rbNote(msg); return;
          }
          runde = Math.floor(minC / block) + 1; lsSet('lssbot_aufbau_runde', runde); lsSet('lssbot_aufbau_seit', 0);
          log(`Aufbau: Block ${runde} – baue bis je ${block * runde} Wachen`, 'ok');
        }
        const k = kinds.slice().sort((a, b) => cnt[a] - cnt[b] || ORD.indexOf(a) - ORD.indexOf(b))[0];
        pool = missing.filter((it) => it.k === k);
      }
    }
    // nächstgelegenen fehlenden Standort zu bestehenden eigenen Gebäuden wählen (Netz wächst zusammenhängend)
    const pts = buildings.map((b) => [b.latitude, b.longitude]);
    let best = pool[0], bestD = Infinity;
    for (const it of pool) {
      let d = Infinity;
      for (const [la, lo] of pts) { if (Math.abs(la - it.lat) > 1) continue; const x = haversine(la, lo, it.lat, it.lon); if (x < d) d = x; }
      if (d < bestD) { bestD = d; best = it; }
    }
    if (S.fahrzeugkauf && shopPending && !S.aufbauModus) { // im Aufbau-Modus hat Bauen bis zum Block Vorrang, die Autos kommen danach
      if (rbWaitLogged !== 'shop') { rbWaitLogged = 'shop'; log('Realbau wartet: erst werden Fahrzeuge für bestehende Wachen gekauft', 'warn'); }
      rbNote('wartet: erst werden Fahrzeuge für bestehende Wachen gekauft'); return;
    }
    if (!(await staffGate(buildings, 'Realbau'))) { rbNote(`wartet auf Personal: ${staffGate.last} Wachen haben Fahrzeuge ohne Personal (Grenze ${S.rbPersonalWarten})`); return; }
    const kind = RB_KINDS[best.k], btype = kind.build();
    const form = await rbPrices();
    const pr = form.prices[btype];
    if (!pr) { log(`Realbau: kein Credits-Preis für ${kind.label} gefunden`, 'err'); rbNote(`kein Credits-Preis für ${kind.label} gefunden`); return; }
    const credits = await rbCreditsNow();
    // 1. Leitstelle für dieses Bundesland sicherstellen
    const lsRes = await rbEnsureLeitstelle(code, buildings, form, credits);
    if (lsRes === 'built' || lsRes === 'wait') { if (lsRes === 'wait') { rbNote(`wartet auf Credits für die Leitstelle ${LAENDER[code]}`); if (rbWaitLogged !== 'ls') { rbWaitLogged = 'ls'; log(`Realbau: warte auf Credits für die Leitstelle ${LAENDER[code]}`, 'warn'); } } return; }
    const stateLs = typeof lsRes === 'number' ? lsRes : null;
    // 2. vorhandene Wachen im Land der Landes-Leitstelle zuordnen (max. 3 pro Durchgang)
    if (stateLs && S.rbLsZuordnen) {
      let n = 0;
      for (const b of buildings) {
        if (n >= 3) break;
        if (b.building_type === 7 || b.leitstelle_building_id === stateLs || rbReassigned.has(b.id)) continue;
        const inLand = items.some((it) => (RB_KINDS[it.k]?.have || []).includes(b.building_type) && Math.abs(it.lat - b.latitude) < 0.02 && haversine(it.lat, it.lon, b.latitude, b.longitude) <= rbRad());
        if (!inLand) continue;
        n++; rbReassigned.add(b.id);
        log(`Realbau: ${b.caption} → Leitstelle ${LAENDER[code]}${S.testmodus ? ' (Test)' : ''}`, 'buy');
        await rbReassign(b, stateLs);
      }
      saveRb();
    }
    // Vorrang für Engpässe: offene Kauf-/Ausbau-Vorschläge bis 300.000 Cr (höchstens 1 Mio. zusammen) bleiben zusätzlich zur Reserve liegen
    const rbHold = Math.min(1e6, VORSCHAU.filter((x) => x.kind !== 'neu' && +x.preis > 0 && +x.preis <= 300000).reduce((a, x) => a + +x.preis, 0));
    if (credits - pr.price < S.rbReserve + rbHold) {
      const msg = `${kind.label} kostet ${fmt(pr.price)} Cr – warte, bis ${fmt(pr.price + S.rbReserve + rbHold)} Cr vorhanden sind${rbHold ? ` (davon ${fmt(rbHold)} Cr für offene Engpass-Vorschläge)` : ''}`;
      if (rbWaitLogged !== msg) { rbWaitLogged = msg; log('Realbau: ' + msg, 'warn'); }
      rbNote(msg); return;
    }
    rbWaitLogged = '';
    const addr = (await getText(`/reverse_address?latitude=${best.lat}&longitude=${best.lon}`)).trim().slice(0, 120);
    const city = best.city || (addr.split(',')[1] || '').replace(/^\s*\d{5}\s*/, '').trim();
    const name = (best.name || `${city || LAENDER[code]} ${kind.label}`).slice(0, 40);
    const nearestLs = buildings.filter((b) => b.building_type === 7).map((b) => [b.id, haversine(b.latitude, b.longitude, best.lat, best.lon)]).sort((a, b) => a[1] - b[1])[0];
    const ls = stateLs ? [stateLs] : nearestLs;
    const pairs = [
      ['utf8', '✓'], ['authenticity_token', form.token],
      ['building[building_type]', String(btype)], ['building[name]', name],
      ['building[latitude]', String(best.lat)], ['building[longitude]', String(best.lon)],
      ['build_with_coins', ''], ['build_as_alliance', ''],
      ['building[address]', addr], ['building[leitstelle_building_id]', ls ? String(ls[0]) : ''],
    ];
    if (btype === 0) pairs.push(['building[start_vehicle_feuerwache]', form.sv]);
    if (btype === 18) pairs.push(['building[start_vehicle_feuerwache_kleinwache]', form.svk]);
    pairs.push(['commit', pr.value]); // immer der Credits-Button, nie Coins
    const entry = { t: new Date().toLocaleString('de-DE'), land: LAENDER[code], typ: (GD.buildingTypes[btype] || {}).caption || kind.label, name, kosten: pr.price };
    if (S.testmodus) {
      rbTestSkip.add(best.id);
      log(`Realbau (Test): würde ${entry.typ} „${name}“ bauen – ${fmt(pr.price)} Cr, ${LAENDER[code]}`, 'buy');
      rbLog.push(Object.assign({ test: true }, entry)); renderRealbau();
      return;
    }
    await post('/buildings', pairs);
    rbSpent(pr.price);
    const ok = !!(await rbWaitBuilt(kind.have, best.lat, best.lon, name));
    if (ok) {
      s.built++; rbLog.push(entry); saveRb(); renderRealbau(); STAT.bought++; saveStats(); rep('bauten'); rep('kaufCredits', pr.price);
      lastShop = 0; // neue Wache direkt mit Fahrzeugen ausstatten
      lastHire = 0; // und Werbung prüfen
      log(`Realbau: ${entry.typ} „${name}“ gebaut – ${fmt(pr.price)} Cr (${LAENDER[code]})`, 'buy');
      rbNote(`baut – zuletzt ${entry.typ} „${name}“`);
    } else {
      rbSkip.add(best.id); saveRb();
      log(`Realbau: Bau von „${name}“ fehlgeschlagen – Standort wird übersprungen`, 'err');
      rbNote(`Bau von „${name}“ fehlgeschlagen – nächster Standort`);
    }
  }

  // ================================================================== Benachrichtigungen
  const notified = new Set();
  const pushLast = {};
  function gmSend(method, url, body) {
    return new Promise((res) => {
      if (typeof GM_xmlhttpRequest !== 'function') { fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body }).then((r) => res(r.ok), () => res(false)); return; }
      GM_xmlhttpRequest({ method, url, data: body, headers: { 'Content-Type': 'application/json' }, timeout: 20000, onload: (r) => res(r.status >= 200 && r.status < 300), onerror: () => res(false), ontimeout: () => res(false) });
    });
  }
  const pushOn = () => !!((S.pushDiscord || '').trim() || ((S.pushTelegramToken || '').trim() && (S.pushTelegramChat || '').trim()));
  // Ruhezeit: nachts nur Wichtiges sofort, der Rest kommt morgens gesammelt
  const PUSHQ = lsGet('lssbot_pushq', []);
  const pushQuiet = () => S.pushRuhe && nightHours();
  async function push(title, text, force) {
    if (!pushOn()) return false;
    if (pushQuiet() && !force && !/^(🛑|💬|⚠️ Zweiter)/.test(title)) { PUSHQ.push([Date.now(), title, String(text).slice(0, 200)]); if (PUSHQ.length > 60) PUSHQ.splice(0, PUSHQ.length - 60); lsSet('lssbot_pushq', PUSHQ); return true; }
    if (!force && pushLast[title] && Date.now() - pushLast[title] < 60e3) return false; // gleiche Meldung höchstens 1×/Minute
    pushLast[title] = Date.now();
    const msg = `${title}\n${text}`.slice(0, 1900);
    let ok = false;
    const dc = (S.pushDiscord || '').trim();
    if (/^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/webhooks\//.test(dc)) ok = (await gmSend('POST', dc, JSON.stringify({ username: 'LSS-Survivor', content: msg }))) || ok;
    const tk = (S.pushTelegramToken || '').trim(), ch = (S.pushTelegramChat || '').trim();
    if (tk && ch) ok = (await gmSend('POST', `https://api.telegram.org/bot${tk}/sendMessage`, JSON.stringify({ chat_id: ch, text: msg }))) || ok;
    return ok;
  }
  // ================================================================== Telegram: Befehle, Kaufknöpfe, Warnungen
  const tgOn = () => !!((S.pushTelegramToken || '').trim() && (S.pushTelegramChat || '').trim());
  function tgApi(method, body) {
    const url = `https://api.telegram.org/bot${(S.pushTelegramToken || '').trim()}/${method}`;
    return new Promise((res) => {
      const done = (txt) => { try { res(JSON.parse(txt)); } catch (e) { res(null); } };
      if (typeof GM_xmlhttpRequest !== 'function') { fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }).then((r) => r.text()).then(done, () => res(null)); return; }
      GM_xmlhttpRequest({ method: 'POST', url, data: JSON.stringify(body || {}), headers: { 'Content-Type': 'application/json' }, timeout: 40000, onload: (r) => done(r.responseText), onerror: () => res(null), ontimeout: () => res(null) });
    });
  }
  const tgSend = (text, extra) => tgApi('sendMessage', Object.assign({ chat_id: (S.pushTelegramChat || '').trim(), text: String(text).slice(0, 3900) }, extra || {}));
  // Kaufvorschau mit Knöpfen
  function tgOffer(x) {
    if (!tgOn() || S.tgKaufKnoepfe === false || !x) return;
    if (pushQuiet()) { PUSHQ.push([Date.now(), '🛒 Kaufvorschlag', `${x.typ} an ${x.wache} (${fmt(x.preis)} Cr) – im Reiter Einkauf freigeben`]); lsSet('lssbot_pushq', PUSHQ); return; }
    tgSend(`🛒 Kaufvorschlag\n${x.typ}\n${x.wache} · ${fmt(x.preis)} Cr${x.grund ? '\n' + x.grund : ''}${x.fehlt ? ' · ' + x.fehlt + '× gefehlt' : ''}`, { reply_markup: { inline_keyboard: [[{ text: '✅ Kaufen', callback_data: 'k:' + x.t }, { text: '❌ Ablehnen', callback_data: 'a:' + x.t }]] } });
  }
  function tgStatus() {
    const V = lastApiVehicles || []; const c = { frei: 0, fahrt: 0, ort: 0 }; V.forEach((v) => { if (v.fms_real === 1 || v.fms_real === 2) c.frei++; else if (v.fms_real === 3) c.fahrt++; else if (v.fms_real === 4) c.ort++; });
    const ms = lastMissions || []; const own = ms.filter((m) => m.user_id === GD.userId);
    const wait = own.filter((m) => !(+m.vehicle_state > 0)).length;
    const d = REPORT[today()] || {}; const earned = d.creditsStart != null && d.creditsEnde != null ? d.creditsEnde - d.creditsStart : null;
    const cph = creditsPerHour(); const dn = DONE[today()] || { ok: 0, miss: [] };
    return `📊 LSS-Survivor ${running ? 'läuft' : 'gestoppt'}${S.nachtModus ? ' · 🌙 Nachtmodus' : ''}${bonusOn() ? ' · 🎉 Bonus-Tage' : ''}\n`
      + `Credits/h: ${cph != null ? fmt(cph) : '–'} · heute: ${earned != null ? fmt(earned) : '–'}\n`
      + `Kontostand: ${fmt(liveBalance || 0)}\n`
      + `Einsätze: ${own.length} eigene (${wait} warten) · ${ms.length - own.length} Verband\n`
      + `Heute: ✓ ${dn.ok} abgeschlossen · ✗ ${dn.miss.length} verpasst\n`
      + `Fahrzeuge: ${c.frei} frei · ${c.fahrt} unterwegs · ${c.ort} vor Ort\n`
      + `Kaufvorschläge offen: ${VORSCHAU.length}`;
  }
  function tgEng() {
    const top = Object.keys(ENG).filter((k) => ENG[k] > 0).sort((a, b) => engValue(b) - engValue(a)).slice(0, 8);
    return top.length ? '🚧 Engpässe\n' + top.map((k) => `${keyLabel(k)}: ${ENG[k]}× · ${fmt(Math.round((ENGC[k] || 0) / 1000))}k Cr${engNearCache[k] ? ' · ' + engNearCache[k] : ''}`).join('\n') : 'Keine Engpässe.';
  }

  // ================================================================== Diagnose: alles Wichtige als Text zum Weiterschicken (ohne Zugangsdaten)
  const SECRET_RX = /^(pushTelegramToken|pushTelegramChat|pushDiscord|pushNtfy|pushPushover.*)$|token|webhook|secret|passw|apikey/i;
  async function diagnose() {
    const L = [];
    const ver = (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '3.0.9';
    const P2 = (n) => String(n).padStart(2, '0');
    const now = new Date();
    L.push(`LSS-Survivor Diagnose · v${ver} · ${now.toLocaleString('de-DE')}`);
    let cr = {}; try { cr = await getJSON('/api/credits'); } catch (e) {}
    L.push(`Konto: ${GD.userName || '?'} (${GD.userId || '?'}) · Credits ${fmt(cr.credits_user_current ?? liveBalance ?? 0)} · gesamt ${fmt(cr.credits_user_total || 0)} · Coins ${cr.coins_user_current ?? liveCoins ?? '?'}`);
    const lk = tabLock();
    { const VV = lastApiVehicles || []; const leer = VV.filter((v) => crewMax(v) > 0 && !(v.assigned_personnel_count > 0)).length; if (!S.autoZuweisung && leer > VV.length * 0.2) L.push(`⚠️ Personal zuweisen ist AUS – ${leer} von ${VV.length} Fahrzeugen ohne Besatzung`); }
    L.push(`Bot: ${running ? 'läuft' : 'gestoppt'}${S.testmodus ? ' · TESTMODUS' : ''} · Tab-Sperre ${lk ? (lk.id === TAB_ID ? 'dieser Tab' : 'anderer Tab vor ' + Math.round((Date.now() - lk.t) / 1000) + ' s') : 'frei'} · Gerät: ${navigator.userAgent.replace(/\s+/g, ' ').slice(0, 120)}`);
    // Einstellungen: nur Abweichungen vom Standard, ohne Zugangsdaten
    const ch = Object.keys(DEFAULTS).filter((k) => !SECRET_RX.test(k) && JSON.stringify(S[k]) !== JSON.stringify(DEFAULTS[k])).map((k) => `${k}=${typeof S[k] === 'string' ? S[k].slice(0, 300) : JSON.stringify(S[k])}`);
    const sec = Object.keys(DEFAULTS).filter((k) => SECRET_RX.test(k)).map((k) => `${k}=${String(S[k] || '').trim() ? 'gesetzt' : 'leer'}`);
    L.push('', '== Einstellungen (geändert) ==', ...ch, 'Zugang: ' + sec.join(', '));
    // Gebäude
    let B = []; try { B = await getJSON('/api/buildings'); } catch (e) {}
    const V = (await getJSON('/api/vehicles').catch(() => null)) || lastApiVehicles || [];
    const bName = (t) => (GD.buildingTypes[String(t)] || {}).caption || ('Typ ' + t);
    const byBt = {}; B.forEach((b) => { const k = bName(b.building_type); const o = (byBt[k] = byBt[k] || { n: 0, lv: [], pers: 0, ext: 0, extBau: 0 }); o.n++; o.lv.push(+b.level || 0); o.pers += +b.personal_count || 0; (b.extensions || []).forEach((e) => { if (e.available) o.ext++; else o.extBau++; }); });
    L.push('', `== Gebäude (${B.length}) ==`, ...Object.entries(byBt).sort((a, b) => b[1].n - a[1].n).map(([k, o]) => `${k}: ${o.n} · Stufe Ø ${(o.lv.reduce((a, b) => a + b, 0) / o.n).toFixed(1)} · Personal ${o.pers} · Erweit. ${o.ext} fertig/${o.extBau} im Bau`));
    const extC = {}; B.forEach((b) => (b.extensions || []).forEach((e) => { const k = e.caption + (e.available ? '' : ' (im Bau)') + (e.available && e.enabled === false ? ' (AUS)' : ''); extC[k] = (extC[k] || 0) + 1; }));
    L.push('Erweiterungen: ' + (Object.entries(extC).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ×${n}`).join(', ') || 'keine'));
    // Fahrzeuge
    const vName = (t) => tname(t);
    const byVt = {}, fms = {}; let noCrew = 0;
    V.forEach((v) => { const k = vName(v.vehicle_type); const o = (byVt[k] = byVt[k] || { n: 0, leer: 0 }); o.n++; if (crewMax(v) > 0 && !(v.assigned_personnel_count > 0)) { o.leer++; noCrew++; } fms[v.fms_real] = (fms[v.fms_real] || 0) + 1; });
    L.push('', `== Fahrzeuge (${V.length}) · ohne Besatzung ${noCrew} · FMS ${Object.entries(fms).map(([k, n]) => k + ':' + n).join(' ')} ==`, Object.entries(byVt).sort((a, b) => b[1].n - a[1].n).map(([k, o]) => `${k} ${o.n}${o.leer ? ' (' + o.leer + ' leer)' : ''}`).join(', '));
    // Engpässe, Ketten, Vorschläge, Käufe
    const top = Object.keys(ENG).filter((k) => ENG[k] > 0).sort((a, b) => engValue(b) - engValue(a)).slice(0, 20);
    L.push('', '== Engpässe ==', ...(top.length ? top.map((k) => `${keyLabel(k)} (${k}): ${ENG[k]}× · ${fmt(Math.round(ENGC[k] || 0))} Cr${ENGB[k] ? ' · ' + ENGB[k] + ' Fzg warten' : ''}`) : ['keine']));
    L.push('', `== Geplante Käufe (Ketten) ${KETTEN.length} ==`, ...KETTEN.slice(0, 15).map((k) => `${tname(k.vt)} @ ${(B.find((b) => b.id === k.bid) || {}).caption || k.bid}${k.grund ? ' – ' + k.grund : ''}`));
    L.push('', `== Kaufvorschläge offen ${VORSCHAU.length} ==`, ...VORSCHAU.slice(0, 12).map((x) => `${x.typ} @ ${x.wache} · ${fmt(x.preis)} Cr${x.grund ? ' – ' + x.grund : ''}`));
    L.push('', '== Letzte Käufe/Bauten ==', ...KAUF.slice(-20).map((x) => `${x.t ? new Date(x.t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''} ${x.typ} @ ${x.wache} · ${fmt(x.preis || 0)} Cr${x.grund ? ' – ' + String(x.grund).slice(0, 60) : ''}`));
    const fb = Object.entries(failedBuy).filter(([, t]) => t > Date.now());
    L.push('', `== Gesperrte Käufe (nicht kaufbar) ${fb.length} ==`, ...fb.slice(0, 25).map(([k, t]) => { const [bid, vt] = k.split(':'); return `${tname(+vt)} @ ${(B.find((b) => b.id === +bid) || {}).caption || bid} bis ${new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`; }));
    L.push('', '== Realbau ==', S.realbauAktiv ? `letzter Durchlauf: ${rbLastRun ? Math.round((Date.now() - rbLastRun) / 60e3) + ' Min.' : 'noch keiner'} · ${rbWhy.msg ? rbWhy.msg + ' (' + new Date(rbWhy.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ')' : 'kein Status'} · lädt: ${Object.keys(rbLoading).filter(rbBusy).join(', ') || '–'}` : 'aus');
    try { L.push('', '== Aufbau ==', `Runde ${lsGet('lssbot_aufbau_runde', 1)} · wartet seit ${lsGet('lssbot_aufbau_seit', 0) ? new Date(lsGet('lssbot_aufbau_seit', 0)).toLocaleString('de-DE') : '–'} · Kauf-Tag ${JSON.stringify(lsGet('lssbot_kauftag', {}))}`); } catch (e) {}
    try { const pend = loadPending(); const pk = Object.entries(pend).map(([id, a]) => `${id}:${a.reduce((s2, x) => s2 + x.n, 0)}`); L.push('Lehrgänge vorgemerkt: ' + (pk.slice(0, 30).join(', ') || 'keine')); } catch (e) {}
    { const nt = Object.values(trailerNoTow); if (nt.length) L.push('', `== Anhänger ohne Zugfahrzeug ${nt.length} ==`, ...nt.map((x) => `${x.t}: ${x.c} @ ${(B.find((b) => b.id === x.b) || {}).caption || x.b}`)); }
    // Protokoll
    const errs = logLines.filter((x) => x.cls === 'err' || x.cls === 'warn').slice(-40);
    L.push('', `== Warnungen/Fehler (letzte ${errs.length}) ==`, ...errs.map((x) => `${x.t} ${x.msg}`.slice(0, 220)));
    L.push('', '== Protokoll (letzte 120) ==', ...logLines.slice(-120).map((x) => `${x.t} ${x.msg}`.slice(0, 220)));
    return L.join('\n').replace(/\d{6,}:[A-Za-z0-9_-]{20,}/g, '[entfernt]'); // Sicherheitsnetz gegen Bot-Tokens
  }
  // Einstellungen zwischen Browsern übertragen – ohne Zugangsdaten (Telegram, Discord …)
  const SECRET_KEY = /^push(Discord|Telegram)|token|webhook|passw|secret|chatid/i;
  const settingsExport = () => { const o = {}; Object.keys(DEFAULTS).forEach((k) => { if (!SECRET_KEY.test(k) && k in S) o[k] = S[k]; }); return 'LSSBOT-SET1:' + JSON.stringify(o); };
  function settingsImport(txt) {
    const t = String(txt || '').trim(); if (!t.startsWith('LSSBOT-SET1:')) throw new Error('kein Einstellungs-Text (muss mit LSSBOT-SET1: beginnen)');
    const o = JSON.parse(t.slice(12)); const ch = [];
    Object.entries(o).forEach(([k, v]) => {
      if (!(k in DEFAULTS) || SECRET_KEY.test(k)) return;
      const d = DEFAULTS[k]; if (d !== null && d !== undefined && typeof v !== typeof d && !(Array.isArray(d) && Array.isArray(v))) return;
      if (JSON.stringify(S[k]) !== JSON.stringify(v)) { ch.push(k); S[k] = v; }
    });
    save(); try { rebuildTypeLimits(); syncFields(); updateUI(); } catch (e) {}
    log(`Einstellungen importiert – ${ch.length} geändert${ch.length ? ': ' + ch.slice(0, 12).join(', ') + (ch.length > 12 ? ' …' : '') : ''}`, 'ok');
    return ch;
  }
  function showSettingsIO(imp) {
    const old = ui.wrap && ui.wrap.parentNode && ui.wrap.parentNode.querySelector('.diag-ov'); if (old) old.remove();
    const ov = document.createElement('div'); ov.className = 'diag-ov';
    ov.innerHTML = `<div class="diag-box"><b>${imp ? '📥 Einstellungen importieren' : '📤 Einstellungen exportieren'}</b><span class="hint"> – ${imp ? 'Text aus dem anderen Browser einfügen. Zugangsdaten bleiben unverändert.' : 'kopieren und im anderen Browser unter „importieren“ einfügen. Zugangsdaten sind nicht drin.'}</span><textarea ${imp ? 'placeholder="LSSBOT-SET1:{…}"' : 'readonly'}></textarea><div class="row">${imp ? '<button class="btn go s-do">Übernehmen</button>' : '<button class="btn go s-copy">📋 Kopieren</button>'}<button class="btn ghost s-x">Schließen</button></div><div class="d-msg hint"></div></div>`;
    ui.wrap.parentNode.appendChild(ov);
    const ta = ov.querySelector('textarea'), msg = ov.querySelector('.d-msg');
    ov.querySelector('.s-x').onclick = () => ov.remove();
    if (!imp) {
      const txt = settingsExport(); ta.value = txt;
      ov.querySelector('.s-copy').onclick = async () => { try { await navigator.clipboard.writeText(txt); msg.textContent = 'Kopiert ✓'; } catch (e) { ta.focus(); ta.setSelectionRange(0, txt.length); try { document.execCommand('copy'); msg.textContent = 'Kopiert ✓'; } catch (x) { msg.textContent = 'Text ist markiert – bitte über das Menü „Kopieren“'; } } };
    } else {
      ov.querySelector('.s-do').onclick = () => { try { const ch = settingsImport(ta.value); msg.textContent = ch.length ? `${ch.length} Einstellungen übernommen ✓` : 'Nichts geändert – alles war schon gleich'; } catch (e) { msg.textContent = 'Fehler: ' + e.message; } };
    }
  }
  async function showDiagnose() {
    const old = ui.wrap && ui.wrap.parentNode && ui.wrap.parentNode.querySelector('.diag-ov'); if (old) old.remove();
    const ov = document.createElement('div'); ov.className = 'diag-ov';
    ov.innerHTML = `<div class="diag-box"><b>🩺 Diagnose</b><span class="hint"> – kopieren und an den Helfer schicken. Zugangsdaten sind nicht drin.</span><textarea readonly>wird erstellt …</textarea><div class="row"><button class="btn go d-copy">📋 Kopieren</button><button class="btn ghost d-file">💾 Datei</button>${tgOn() ? '<button class="btn ghost d-tg">✈️ Telegram</button>' : ''}<button class="btn ghost d-x">Schließen</button></div><div class="d-msg hint"></div></div>`;
    ui.wrap.parentNode.appendChild(ov);
    const ta = ov.querySelector('textarea'), msg = ov.querySelector('.d-msg');
    let txt = ''; try { txt = await diagnose(); } catch (e) { txt = 'Diagnose-Fehler: ' + e; }
    ta.value = txt;
    ov.querySelector('.d-x').onclick = () => ov.remove();
    ov.querySelector('.d-copy').onclick = async () => {
      try { await navigator.clipboard.writeText(txt); msg.textContent = 'Kopiert ✓'; }
      catch (e) { ta.removeAttribute('readonly'); ta.focus(); ta.setSelectionRange(0, txt.length); try { document.execCommand('copy'); msg.textContent = 'Kopiert ✓'; } catch (x) { msg.textContent = 'Text ist markiert – bitte über das Menü „Kopieren“'; } }
    };
    ov.querySelector('.d-file').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); a.download = `lss-survivor-diagnose-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.txt`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); msg.textContent = 'Datei gespeichert (Downloads/Dateien-App)'; };
    const tgB = ov.querySelector('.d-tg'); if (tgB) tgB.onclick = async () => { msg.textContent = 'sende …'; msg.textContent = (await tgDocument(txt)) ? 'An Telegram geschickt ✓' : 'Telegram ging nicht – bitte Kopieren nehmen'; };
  }
  // ================================================================== Reiter „Alarmiert“: eigene laufende Einsätze – was fehlt, wie lange noch, Teilen-Knopf
  let almBusy = false, almData = [], almAt = 0, almOff = 0, almDrv = new Map();
  const almFmt = (sec) => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60; return h ? `${h}:${String(m).padStart(2, '0')} Std.` : `${m}:${String(x).padStart(2, '0')} Min.`; };
  const almMiss = (m) => { let o = {}; try { o = typeof m.missing_text === 'string' ? JSON.parse(m.missing_text) : (m.missing_text || {}); } catch (e) { o = { vehicles: String(m.missing_text || '') }; } return [o.vehicles, o.personnel, o.other].filter((x) => x && String(x).trim()).join(' · '); };
  // was fehlt WIRKLICH noch? Fahrzeuge auf Anfahrt (Status 3, Ziel = dieser Einsatz) abziehen
  const almRest = (m) => {
    let o = {}; try { o = typeof m.missing_text === 'string' ? JSON.parse(m.missing_text) : (m.missing_text || {}); } catch (e) { o = { vehicles: String(m.missing_text || '') }; }
    const drv0 = almDrv.get(m.id) || [], drv = drv0.slice(), rest = [], onway = [];
    if (o.vehicles && String(o.vehicles).trim()) {
      let items = []; try { items = splitMissing('Fehlende Fahrzeuge: ' + o.vehicles).items || []; } catch (e) { items = []; }
      if (!items.length) rest.push(String(o.vehicles).trim());
      for (const [n, cap, h] of items) {
        const k = h ? null : captionToKey(cap); let left = +n || 0;
        if (k) { const ok = new Set(vehForKey(k).map(Number)); for (let i = 0; i < drv.length && left > 0; i++) if (ok.has(drv[i])) { drv.splice(i, 1); i--; left--; } }
        if (left > 0) rest.push(`${left} ${cap}`); if ((+n || 0) - left > 0) onway.push(`${(+n || 0) - left}× ${cap}`);
      }
    }
    [o.personnel, o.other].forEach((x) => { if (x && String(x).trim()) rest.push(String(x).trim() + (drv0.length ? ' (evtl. schon unterwegs)' : '')); });
    return { rest: rest.join(', '), onway: onway.join(', '), drvN: drv0.length, any: !!((o.vehicles && String(o.vehicles).trim()) || o.personnel || o.other) };
  };
  const almCanShare = (m) => !isShared(m.id) && shared[m.id] !== -1 && inAllianceArea(m) && !outsideLS(m) && (m.sw || (+m.average_credits || 0) >= (+S.teilenMinCredits || 5000));
  async function renderAlm(fetchNew) {
    const pane = ui.wrap && ui.wrap.querySelector('.pane[data-p="alm"]'); if (!pane || pane.hidden) return;
    const box = pane.querySelector('.almlist'), sum = pane.querySelector('.almsum');
    if (fetchNew || Date.now() - almAt > 30000) {
      if (almBusy) return; almBusy = true;
      try {
        const vs = Date.now() - apiFetchedAt < 20000 && lastApiVehicles.length ? lastApiVehicles : await getJSON('/api/vehicles');
        almDrv = new Map(); vs.forEach((v) => { if (v.fms_real === 3 && v.target_type === 'mission' && v.target_id) { if (!almDrv.has(v.target_id)) almDrv.set(v.target_id, []); almDrv.get(v.target_id).push(+v.vehicle_type); } });
        const j = await getJSON('/map/missions_json', true); const ms = j.missions || []; almData = ms.filter((m) => m.user_id === GD.userId && +m.vehicle_state > 0); almAt = Date.now(); const dn = ms.find((m) => +m.date_now)?.date_now; almOff = dn ? Date.now() / 1000 - dn : 0; }
      catch (e) { sum.textContent = 'Konnte Einsätze nicht laden: ' + e.message; } finally { almBusy = false; }
    }
    const now = Date.now() / 1000 - almOff; const only = pane.querySelector('.alm-f').checked;
    const rows = almData.map((m) => { const r = almRest(m); const miss = r.rest; const left = !r.any && +m.date_end > now ? +m.date_end - now : null; return { m, miss, left, r }; })
      .filter((r) => !only || r.miss)
      .sort((a, b) => (!!b.miss - !!a.miss) || (a.miss ? (+b.m.average_credits || 0) - (+a.m.average_credits || 0) : (a.left ?? 9e9) - (b.left ?? 9e9)));
    const nMiss = rows.filter((r) => r.miss).length;
    sum.textContent = `${almData.length} alarmierte Einsätze · ${rows.filter((x) => x.miss).length} mit Fehlendem · ${rows.filter((x) => !x.miss && x.r.any).length} Rest auf Anfahrt · Stand ${new Date(almAt).toLocaleTimeString('de-DE')}`;
    const e = (x) => String(x == null ? '' : x).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
    box.innerHTML = rows.length ? rows.map(({ m, miss, left, r }) => {
      const sh = shared[m.id] > 1 ? `<div class="ax shr">🤝 geteilt · Schlussfahrzeug ab ${new Date(shared[m.id]).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</div>` : isShared(m.id) ? '<div class="ax shr">🤝 im Verband freigegeben</div>' : '';
      const st = (miss ? `<div class="ax miss">fehlt: ${e(miss)}</div>` : '')
        + (r.onway ? `<div class="ax drv">unterwegs: ${e(r.onway)}</div>` : '')
        + (!miss && r.any && !r.onway ? `<div class="ax drv">Fehlendes auf Anfahrt (${r.drvN} Fahrzeuge)</div>` : '')
        + (!r.any ? (left != null ? `<div class="ax ok">läuft noch <span class="almleft" data-end="${+m.date_end}">${almFmt(left)}</span></div>` : `<div class="ax drv">${r.drvN ? r.drvN + ' Fahrzeuge auf Anfahrt' : 'gleich fertig'}</div>`) : '');
      const btn = (almCanShare(m) ? `<button class="btn ghost alm-s" data-id="${m.id}" title="Schlussfahrzeuge werden vorher zurückgeholt, die Endzeit wird als Rückmeldung in den Einsatz geschrieben">🤝 Teilen</button>` : '')
        + (!isShared(m.id) ? `<button class="btn ghost alm-c" data-id="${m.id}" title="Mit Coins sofort fertigstellen – erst Preis anzeigen, zweiter Klick bestätigt">🪙 Fertig</button>` : '');
      return `<div class="almrow"><div class="am"><div class="at" data-id="${m.id}">${e(m.caption)}${m.sw ? ' <span class="hint">(geplant)</span>' : ''}</div><div class="ax">~${fmt(+m.average_credits || 0)} Cr · ${e((m.address || '').split(',').slice(-1)[0].trim())}</div>${st}${sh}</div>${btn}</div>`;
    }).join('') : `<div class="hint" style="padding:8px">${only ? 'Bei keinem alarmierten Einsatz fehlt gerade etwas.' : 'Gerade kein eigener Einsatz alarmiert.'}</div>`;
    box.querySelectorAll('.at').forEach((a) => { a.onclick = () => { try { UW.lightboxOpen('/missions/' + a.dataset.id); } catch (x) { window.open('/missions/' + a.dataset.id, '_blank'); } }; });
    box.querySelectorAll('.alm-s').forEach((b) => { b.onclick = async () => {
      const m = almData.find((x) => x.id === +b.dataset.id); if (!m) return;
      b.disabled = true; b.textContent = '…';
      let ok = false; try { ok = await exclusive(() => shareMission(m, m.sw ? 'sw' : 'manuell', {})); } catch (x) { log('Teilen: ' + x.message, 'err'); }
      if (ok) log(`${m.caption}: von Hand im Verband freigegeben`, 'fr');
      else log(`${m.caption}: Teilen ging nicht – ${shared[m.id] === -1 ? 'Bundesland/Leitstelle nicht erlaubt' : shared[m.id] === 2 ? 'kein Freigabe-Knopf (schon geteilt?)' : 'Limit pro Stunde, Land unbekannt oder Schlussfahrzeug noch vor Ort'}`, 'warn');
      renderAlm(true);
    }; });
    box.querySelectorAll('.alm-c').forEach((b) => { b.onclick = async () => {
      const m = almData.find((x) => x.id === +b.dataset.id); if (!m) return;
      if (b.dataset.href && Date.now() - (+b.dataset.armed || 0) < 8000) { // zweiter Klick: wirklich fertigstellen
        b.disabled = true; b.textContent = '…'; const cost = +b.dataset.cost || 0;
        let ok = false; try { ok = await act(b.dataset.href); } catch (x) { log('Coins: ' + x.message, 'err'); }
        if (ok && !S.testmodus) { if (liveCoins != null) liveCoins -= cost; rep('coins', cost); rep('fertigCoins'); recentlySent.set(m.id, { t: Date.now(), vehicles: [] }); }
        log(ok ? `${m.caption}: von Hand mit ${cost} Coins fertiggestellt${S.testmodus ? ' (Test)' : ''}` : `${m.caption}: Fertigstellen mit Coins ging nicht`, ok ? 'buy' : 'warn');
        setTimeout(() => renderAlm(true), 1500); return;
      }
      b.disabled = true; b.textContent = '…';
      try {
        const pg = parseMissionPage(await getText('/missions/' + m.id), m);
        if (!pg || !pg.finishCoins) { b.textContent = 'nicht möglich'; return; }
        const have = +(await getJSON('/api/credits')).coins_user_current;
        b.dataset.href = pg.finishCoins.href; b.dataset.cost = pg.finishCoins.cost ?? ''; b.dataset.armed = Date.now();
        b.textContent = pg.finishCoins.cost != null ? `Wirklich ${pg.finishCoins.cost} Coins? (${have})` : 'Wirklich? (Preis unbekannt)';
        b.disabled = false;
        setTimeout(() => { if (b.isConnected && Date.now() - (+b.dataset.armed || 0) >= 8000) { delete b.dataset.href; b.textContent = '🪙 Fertig'; } }, 8100);
      } catch (x) { b.textContent = 'Fehler'; log('Coins: ' + x.message, 'err'); }
    }; });
  }
  setInterval(() => { try { const pane = ui.wrap && ui.wrap.querySelector('.pane[data-p="alm"]'); if (!pane || pane.hidden || document.hidden) return; const now = Date.now() / 1000 - almOff; pane.querySelectorAll('.almleft').forEach((x) => { x.textContent = almFmt(+x.dataset.end - now); }); if (Date.now() - almAt > 30000) renderAlm(true); } catch (e) {} }, 1000);
  // ================================================================== Reiter „Personal“: Ist/Soll/Bedarf je Wache, stehende Fahrzeuge, eigene Lehrgänge (mit Coins sofort fertig)
  let persBusy = false, persData = null, persAt = 0, persView = 'wachen';
  async function loadPers(force) {
    const pane = ui.wrap && ui.wrap.querySelector('.pane[data-p="pers"]'); if (!pane || pane.hidden) return;
    if (persBusy) return; if (!force && persData && Date.now() - persAt < 120e3) { renderPers(); return; }
    persBusy = true; if (!persData) pane.querySelector('.perslist').innerHTML = '<div class="hint" style="padding:8px">Lade Wachen, Fahrzeuge und Lehrgänge …</div>';
    try {
      const [bs, vs, sj] = await Promise.all([getJSON('/api/buildings'), Date.now() - apiFetchedAt < 30000 && lastApiVehicles.length ? Promise.resolve(lastApiVehicles) : getJSON('/api/vehicles'), getJSON('/api/schoolings').catch(() => null)]);
      try { buildTow(vs); } catch (e) {}
      const W = new Map();
      (bs || []).forEach((b) => W.set(b.id, { b, need: 0, nV: 0, leer: 0, kurz: 0, ausb: 0, stand: [] }));
      (vs || []).forEach((v) => {
        const w = W.get(v.building_id); if (!w) return; const mx = crewMax(v); if (!(mx > 0)) return;
        const t = trainingV(v); const a = v.assigned_personnel_count || 0; const mn = Math.max(1, t.min || 1);
        w.nV++; w.need += mx;
        if (a === 0) w.leer++; else if (a < mn) w.kurz++;
        if (a < mn || noGo[v.id] > Date.now()) { const why = t.keys.length ? 'Ausbildung' : 'Personal'; if (t.keys.length) w.ausb++; w.stand.push({ id: v.id, n: v.caption || tname(v.vehicle_type), why, a, mn }); }
      });
      const mine = new Set((bs || []).map((b) => b.id));
      const runs = ((sj && sj.result) || []).filter((r) => r.running !== false && mine.has(r.building_id)).map((r) => ({ id: r.id, bid: r.building_id, bname: (W.get(r.building_id) || { b: {} }).b.caption || '?', title: r.education_title || 'Lehrgang', open: +r.open_spaces || 0, t: parseT(r.finish_time) })).filter((r) => r.t > Date.now() - 60e3).sort((x, y) => x.t - y.t);
      persData = { W: [...W.values()].filter((w) => w.nV > 0), runs, ok: !!sj }; persAt = Date.now();
    } catch (e) { pane.querySelector('.perslist').innerHTML = `<div class="hint" style="padding:8px">Konnte nicht laden: ${escH(e.message)}</div>`; }
    finally { persBusy = false; }
    renderPers();
  }
  function renderPers() {
    const pane = ui.wrap && ui.wrap.querySelector('.pane[data-p="pers"]'); if (!pane || pane.hidden || !persData) return;
    const box = pane.querySelector('.perslist'); const D = persData;
    const ist = D.W.reduce((s, w) => s + (w.b.personal_count || 0), 0), soll = D.W.reduce((s, w) => s + (w.b.personal_count_target || 0), 0), bed = D.W.reduce((s, w) => s + w.need, 0);
    const stand = D.W.reduce((s, w) => s + w.stand.length, 0), ausb = D.W.reduce((s, w) => s + w.ausb, 0);
    const prob = D.W.map((w) => { const b = w.b, tg = +b.personal_count_target || 0, pc = +b.personal_count || 0; const flags = [];
      if (tg && tg < w.need) flags.push(`Sollstärke ${tg} &lt; Bedarf ${w.need} – Werbung hört zu früh auf`);
      if (pc < Math.min(w.need, tg || w.need) && !b.hiring_automatic && !(+b.hiring_phase > 0)) flags.push('keine Werbung aktiv');
      if (w.ausb) flags.push(`${w.ausb} Fahrzeug${w.ausb > 1 ? 'e' : ''} warten auf Ausbildung`);
      if (w.stand.length - w.ausb > 0) flags.push(`${w.stand.length - w.ausb} Fahrzeug${w.stand.length - w.ausb > 1 ? 'e' : ''} ohne genug Personal`);
      return { w, flags, gap: Math.max(0, w.need - pc) }; }).filter((x) => x.flags.length);
    let h = kpi3([`${fmt(ist)}`, `Personal (Soll ${fmt(soll)})`], [fmt(bed), 'Bedarf voll besetzt'], [fmt(stand), `Fahrzeuge stehen (${fmt(ausb)} Ausbildung)`]);
    h += `<div class="bt"><button data-v="wachen" class="${persView === 'wachen' ? 'on' : ''}">🏠 Wachen (${prob.length})</button><button data-v="kurse" class="${persView === 'kurse' ? 'on' : ''}">🎓 Lehrgänge (${D.runs.length})</button><button data-v="neu">↻ Neu laden</button></div>`;
    if (persView === 'kurse') {
      if (!D.ok) h += '<div class="empty">Lehrgänge konnten nicht geladen werden.</div>';
      else if (!D.runs.length) h += '<div class="empty">In deinen Schulen läuft gerade kein Lehrgang.</div>';
      else h += D.runs.map((r) => `<div class="almrow"><div class="am"><div class="at" data-bid="${r.bid}">${escH(r.title)}</div><div class="ax">${escH(r.bname)}${r.open ? ` · ${r.open} Plätze frei` : ''}</div><div class="ax ok">${bauLeft(r.t)} · fertig ${bauWhen(r.t)}</div></div><button class="btn ghost pers-c" data-id="${r.id}" title="Lehrgang mit Coins sofort beenden – zweiter Klick bestätigt">🪙 Fertig</button></div>`).join('');
      h += '<div class="day-sum">Sofort fertig kostet im Spiel 6 Coins je Lehrgang. Der Knopf zeigt erst deinen Coin-Stand, der zweite Klick innerhalb von 8 Sekunden beendet genau diesen Lehrgang.</div>';
    } else {
      prob.sort((x, y) => y.w.stand.length - x.w.stand.length || y.gap - x.gap);
      const lowN = D.W.filter((w) => +w.b.personal_count_target > 0 && w.need > +w.b.personal_count_target).length;
      h += `<div class="row" style="margin:4px 0"><button class="btn ghost pers-bal" style="flex:1" title="Verschiebt Leute ohne Ausbildung von Wachen mit Reserve an Wachen mit leeren Plätzen. Nutzt nur das kostenlose Wochen-Kontingent.">⇄ Personal-Ausgleich jetzt</button></div>`;
      if (lowN) h += `<div class="row" style="margin:4px 0"><button class="btn ghost pers-soll" style="flex:1" title="Setzt bei diesen Wachen die Sollstärke auf die volle Besatzung (höchstens Spielgrenze). Kostet nichts.">⬆️ Sollstärke bei ${lowN} Wache${lowN > 1 ? 'n' : ''} anheben</button></div>`;
      h += prob.length ? prob.map(({ w, flags }) => { const b = w.b; const noHire = !b.hiring_automatic && !(+b.hiring_phase > 0);
        return `<div class="almrow"><div class="am"><div class="at" data-bid="${b.id}">${escH(b.caption)}</div><div class="ax">Personal ${fmt(b.personal_count || 0)} · Soll ${fmt(b.personal_count_target || 0)} · Bedarf ${fmt(w.need)} · ${w.nV} Fahrzeuge${b.hiring_automatic ? ' · Werbung automatisch' : +b.hiring_phase > 0 ? ' · Werbung läuft' : ''}</div>${flags.map((f) => `<div class="ax miss">${f}</div>`).join('')}${w.stand.length ? `<div class="ax drv">stehen: ${w.stand.slice(0, 6).map((s) => `${escH(s.n)} (${s.a}/${s.mn}${s.why === 'Ausbildung' ? ', Ausb.' : ''})`).join(', ')}${w.stand.length > 6 ? ' …' : ''}</div>` : ''}</div>${noHire ? `<button class="btn ghost pers-h" data-bid="${b.id}" title="Öffnet die Seite „Neue Leute werben“ dieser Wache">📣 Werben</button>` : ''}</div>`; }).join('')
        : '<div class="empty">Alles gut: Jede Wache hat genug Personal und Ausbildung für ihre Fahrzeuge.</div>';
      h += '<div class="day-sum">Bedarf = volle Besatzung aller Fahrzeuge der Wache. Liegt die Sollstärke darunter, wirbt das Spiel nicht weiter – dann im Gebäude die Sollstärke erhöhen. Fehlende Ausbildungen startet der Bot selbst (Einstellung „Ausbildung“).</div>';
    }
    h += `<div class="day-sum">Stand ${new Date(persAt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div>`;
    const sc = box.scrollTop; box.innerHTML = h; box.scrollTop = sc;
    const open = (u) => { try { UW.lightboxOpen(u); } catch (e) { window.open(u, '_blank'); } };
    box.querySelectorAll('.bt button').forEach((b) => { b.onclick = () => { if (b.dataset.v === 'neu') loadPers(true); else { persView = b.dataset.v; box.scrollTop = 0; renderPers(); } }; });
    box.querySelectorAll('.at[data-bid]').forEach((a) => { a.onclick = () => open('/buildings/' + a.dataset.bid); });
    box.querySelectorAll('.pers-bal').forEach((b) => { b.onclick = async () => { b.disabled = true; b.textContent = 'verschiebe …'; try { const n = await balanceTick(null, true); b.textContent = `${n} Leute verschoben ✓`; setTimeout(() => loadPers(true), 3000); } catch (x) { b.textContent = 'Fehler: ' + x.message; } }; });
    box.querySelectorAll('.pers-soll').forEach((b) => { b.onclick = async () => {
      b.disabled = true; b.textContent = 'hebe an …';
      try { const bs = await getJSON('/api/buildings'); const dem = {}; D.W.forEach((w) => { dem[w.b.id] = w.need; }); const n = await raiseTargets(bs, dem, true); b.textContent = `${n} Wache${n === 1 ? '' : 'n'} angehoben ✓`; setTimeout(() => loadPers(true), 3000); }
      catch (x) { b.textContent = 'Fehler: ' + x.message; }
    }; });
    box.querySelectorAll('.pers-h').forEach((b) => { b.onclick = () => open('/buildings/' + b.dataset.bid + '/hire'); });
    box.querySelectorAll('.pers-c').forEach((b) => { b.onclick = async () => {
      const id = +b.dataset.id; const r = D.runs.find((x) => x.id === id); if (!r) return;
      if (Date.now() - (+b.dataset.armed || 0) < 8000) {
        b.disabled = true; b.textContent = '…';
        // nur beenden, wenn der Lehrgang noch läuft und zu einer eigenen Schule gehört
        let ok = false; try { const sj = await getJSON('/api/schoolings'); const still = ((sj && sj.result) || []).find((x) => x.id === id && x.running !== false && D.W.some((w) => w.b.id === x.building_id));
          if (!still) { b.textContent = 'läuft nicht mehr'; return; } ok = await act(`/schoolings/${id}/education/finish`); } catch (x) { log('Lehrgang: ' + x.message, 'err'); }
        if (ok && !S.testmodus) { if (liveCoins != null) liveCoins -= 6; rep('coins', 6); }
        log(ok ? `${r.title} (${r.bname}) mit Coins sofort beendet${S.testmodus ? ' (Test)' : ''}` : `${r.title}: Beenden mit Coins ging nicht`, ok ? 'buy' : 'warn');
        setTimeout(() => loadPers(true), 2000); return;
      }
      b.disabled = true; b.textContent = '…';
      try { const have = +(await getJSON('/api/credits')).coins_user_current; b.dataset.armed = Date.now(); b.textContent = have >= 6 ? `Wirklich 6 Coins? (${have})` : `Zu wenig Coins (${have})`; b.disabled = have < 6; }
      catch (x) { b.textContent = 'Fehler'; b.disabled = false; return; }
      setTimeout(() => { if (b.isConnected && Date.now() - (+b.dataset.armed || 0) >= 8000) { b.textContent = '🪙 Fertig'; b.disabled = false; } }, 8100);
    }; });
  }

  // ================================================================== Analyse „Gegenden“: wo fehlt es am häufigsten? (aus den Engpass-Einsatzorten)
  let gegCache = null, gegAt = 0;
  async function renderGegend() {
    const box = ui.wrap && ui.wrap.querySelector('.anag'); if (!box) return;
    if (!gegCache || Date.now() - gegAt > 300e3) { box.innerHTML = '<div class="empty">Lade Wachen …</div>'; try { gegCache = (await getJSON('/api/buildings')).filter((b) => [0, 2, 5, 6, 9, 12, 13, 15, 18, 19, 20].includes(b.building_type)); gegAt = Date.now(); } catch (e) { box.innerHTML = '<div class="empty">Wachen konnten nicht geladen werden.</div>'; return; } }
    const nowM = Date.now() / 60000, days = 7;
    const G = new Map();
    Object.entries(ENGPTS).forEach(([k, L]) => (L || []).forEach((p) => {
      if (nowM - (p[3] || nowM) > days * 1440) return;
      let best = null, bd = Infinity; for (const b of gegCache) { const d = haversine(p[0], p[1], b.latitude, b.longitude); if (d < bd) { bd = d; best = b; } }
      if (!best) return; const g = G.get(best.id) || { b: best, n: 0, cr: 0, keys: {}, km: 0 };
      g.n++; g.cr += p[2] || 0; g.keys[k] = (g.keys[k] || 0) + 1; g.km += bd / 1000; G.set(best.id, g);
    }));
    const rows = [...G.values()].sort((a, b) => b.cr - a.cr || b.n - a.n);
    const tot = rows.reduce((s, g) => s + g.n, 0), cr = rows.reduce((s, g) => s + g.cr, 0);
    let h = kpi3([fmt(tot), `Engpässe (${days} Tage)`], [fmt(Math.round(cr / 1000)) + 'k', 'Credits betroffen'], [fmt(rows.length), 'Gegenden']);
    h += rows.length ? rows.slice(0, 40).map((g) => {
      const ks = Object.entries(g.keys).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, n]) => `${escH(keyLabel(k))} ${n}×`).join(', ');
      return `<div class="bx" data-bid="${g.b.id}"><b>${escH(g.b.caption)}</b><span class="r">${g.n}× · ${fmt(Math.round(g.cr / 1000))}k Cr</span><em style="grid-column:1/3;white-space:normal">fehlte: ${ks} · im Schnitt ${(g.km / g.n).toFixed(1)} km von der Wache</em></div>`;
    }).join('') : '<div class="empty">In den letzten 7 Tagen keine Engpässe mit Ort erfasst.</div>';
    h += '<div class="day-sum">Jeder Einsatz, bei dem etwas fehlte, zählt zur nächstgelegenen eigenen Wache. Oben = dort fehlen die meisten Credits. Gute Stelle für Ausbau oder Kauf der genannten Fahrzeuge; die Kaufvorschau nutzt dieselben Orte.</div>';
    box.innerHTML = h;
    box.querySelectorAll('.bx[data-bid]').forEach((a) => { a.onclick = () => { try { UW.lightboxOpen('/buildings/' + a.dataset.bid); } catch (e) { window.open('/buildings/' + a.dataset.bid, '_blank'); } }; });
  }
  // ================================================================== Analyse „Kliniken“: eigene Krankenhäuser + Einlieferungen der letzten 7 Tage
  async function renderKliniken() {
    const box = ui.wrap && ui.wrap.querySelector('.anah'); if (!box) return;
    let kh = [], allB = []; try { allB = await getJSON('/api/buildings'); kh = allB.filter((b) => b.building_type === 4); } catch (e) {}
    // eigen/Verband über die Gebäude-ID bestimmen (der Text der Zielliste ist dafür unzuverlässig); eigene Nicht-Kliniken (z. B. Bergwacht) ausblenden
    const ownT = new Map(allB.map((b) => [b.id, b.building_type]));
    const since = Date.now() - 7 * 864e5; const L = KHLOG.filter((r) => r.t > since && !(ownT.has(r.id) && ownT.get(r.id) !== 4)).map((r) => Object.assign({}, r, { al: ownT.has(r.id) ? 0 : 1 }));
    const by = new Map(); L.forEach((r) => { const o = by.get(r.id) || { n: r.n, al: r.al, c: 0, voll: 0, ohneFA: 0 }; o.c++; if (r.b >= 0 && r.b < r.p) o.voll++; if (r.s === 0) o.ohneFA++; by.set(r.id, o); });
    const noBed = L.filter((r) => !r.anyBed).length, noSp = L.filter((r) => r.s !== 1 && !r.anySp).length, al = L.filter((r) => r.al).length;
    let h = kpi3([fmt(L.length), 'Einlieferungen (7 Tage)'], [fmt(noSp), 'ohne passende Fachabteilung'], [fmt(noBed), 'kein Bett frei in Reichweite']);
    const own = new Set(kh.map((b) => b.id));
    h += `<div class="day-sum">${fmt(al)} davon in Verbands-Kliniken (kostet Abgabe), ${fmt(L.length - al)} in eigene.</div>`;
    const hot = [...by.entries()].sort((a, b) => b[1].c - a[1].c).slice(0, 25);
    if (hot.length) h += '<div class="day-sum"><b>Meist angefahren</b></div>' + hot.map(([id, o]) => `<div class="bx"${own.has(id) ? ` data-bid="${id}"` : ''}><b>${escH(o.n)}${own.has(id) ? '' : ' <span class="hint">(Verband)</span>'}</b><span class="r${o.voll || o.ohneFA ? ' warn' : ''}">${o.c}×</span><em style="grid-column:1/3;white-space:normal">${o.voll ? `zu wenig Betten ${o.voll}× · ` : ''}${o.ohneFA ? `ohne Fachabteilung ${o.ohneFA}×` : 'passte meistens'}</em></div>`).join('');
    else h += '<div class="empty">Noch keine Einlieferungen erfasst – die Auswertung füllt sich, sobald der Bot Sprechwünsche bearbeitet.</div>';
    if (kh.length) {
      h += '<div class="day-sum"><b>Eigene Krankenhäuser</b> (Betten = 10 + Ausbaustufe)</div>';
      h += kh.slice().sort((a, b) => ((by.get(b.id) || {}).c || 0) - ((by.get(a.id) || {}).c || 0)).map((b) => { const u = by.get(b.id) || { c: 0, voll: 0 }; const fa = (b.extensions || []).filter((e) => e.available).map((e) => e.caption); const bau = (b.extensions || []).filter((e) => !e.available).length;
        return `<div class="bx" data-bid="${b.id}"><b>${escH(b.caption)}</b><span class="r${u.voll ? ' warn' : ''}">${10 + (+b.level || 0)} Betten · ${u.c}×</span><em style="grid-column:1/3;white-space:normal">${fa.length ? escH(fa.join(', ')) : 'keine Fachabteilung'}${bau ? ` · ${bau} im Bau` : ''}${u.voll >= 3 ? ' · oft voll → Ausbaustufe lohnt' : ''}</em></div>`; }).join('');
    }
    h += '<div class="day-sum">„Ohne Fachabteilung“ = in Reichweite gab es keine Klinik mit passender Abteilung (weniger Credits). Häuft sich das bei einer Klinik, dort die fehlende Fachabteilung bauen.</div>';
    box.innerHTML = h;
    box.querySelectorAll('.bx[data-bid]').forEach((a) => { a.onclick = () => { try { UW.lightboxOpen('/buildings/' + a.dataset.bid); } catch (e) { window.open('/buildings/' + a.dataset.bid, '_blank'); } }; });
  }
  // ================================================================== Personal-Ausgleich: Leute von Wachen mit Reserve an Wachen mit leeren Plätzen verschieben (kostenloses Wochen-Kontingent)
  let lastBalance = 0;
  const PSKIP = new Set(['type', 'name', 'id', 'value', 'class', 'building_id', 'checked', 'disabled', 'style']);
  const pTrained = (c) => [...c.attributes].some((a) => !PSKIP.has(a.name) && a.value === 'true');
  async function balanceTick(apiVehicles, force) {
    if (!S.personalAusgleich && !force) return 0;
    if (!force && Date.now() - lastBalance < 6 * 3600e3) return 0;
    lastBalance = Date.now();
    if (!Object.keys(GD.vehicleTypes || {}).length) return 0;
    const B = await getJSON('/api/buildings'); const V = apiVehicles && apiVehicles.length ? apiVehicles : await getJSON('/api/vehicles');
    const need = {}, open = {};
    V.forEach((v) => { const m = crewMax(v); if (!(m > 0)) return; need[v.building_id] = (need[v.building_id] || 0) + m; const t = training(v.vehicle_type); if ((v.assigned_personnel_count || 0) < Math.max(1, t.min || 1)) open[v.building_id] = (open[v.building_id] || 0) + 2; else if ((v.assigned_personnel_count || 0) < m) open[v.building_id] = (open[v.building_id] || 0) + 1; });
    const byId = new Map(B.map((b) => [b.id, b]));
    const targets = B.filter((b) => !NO_STAFF.has(b.building_type) && (need[b.id] || 0) > (b.personal_count || 0) && open[b.id] > 0)
      .sort((a, b) => (open[b.id] - open[a.id]) || ((need[b.id] - b.personal_count) - (need[a.id] - a.personal_count)));
    const reserve = (b) => (b.personal_count || 0) - (need[b.id] || 0) - Math.max(10, Math.ceil((need[b.id] || 0) * 0.15)); // Puffer für Ausbildung & Ausfälle
    let moved = 0, left = null;
    for (const t of targets.slice(0, force ? 15 : 6)) {
      if (left === 0 || !running && !force) break;
      let d; try { d = P(await getText(`/buildings/${t.id}/hire`)); } catch (e) { continue; }
      const f = d.querySelector('form[action*="adopt"]'); if (!f) continue;
      { // Die Anzeige „Noch verschiebbar“ hinkt nach – eigene Wochen-Zählung (ab Montag neu) abziehen
        const wk = (() => { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.toISOString().slice(0, 10); })();
        const AU = lsGet('lssbot_ausgleich', {}); if (AU.wk !== wk) { AU.wk = wk; AU.used = 0; lsSet('lssbot_ausgleich', AU); }
        left = Math.max(0, (+((d.querySelector('#schooling_free') || {}).textContent || '0').trim() || 0) - (AU.used || 0)); }
      if (left <= 0) { left = 0; break; }
      let want = Math.min(left, (need[t.id] || 0) - (t.personal_count || 0), +S.ausgleichMax || 10);
      const srcs = [...d.querySelectorAll('.personal-select-heading[building_id]')].map((x) => byId.get(+x.getAttribute('building_id'))).filter((b) => b && reserve(b) > 0)
        .sort((a, b) => haversine(a.latitude, a.longitude, t.latitude, t.longitude) / 1000 - reserve(a) / 20 - (haversine(b.latitude, b.longitude, t.latitude, t.longitude) / 1000 - reserve(b) / 20));
      const ids = [], from = [];
      for (const s of srcs) {
        if (ids.length >= want) break;
        let sd; try { sd = P(await getText(`/buildings/${s.id}/schooling_personal_select`)); } catch (e) { continue; }
        const free = [...sd.querySelectorAll('input.schooling_checkbox')].filter((c) => !c.disabled && !pTrained(c) && !(c.closest('tr') || c).querySelector('a[href*="/vehicles/"]') && !/Im Unterricht|nicht verfügbar/i.test((c.closest('tr') || {}).textContent || ''));
        const take = free.slice(0, Math.min(want - ids.length, reserve(s)));
        if (take.length) { take.forEach((c) => ids.push(c.value)); from.push(`${s.caption} ${take.length}`); s.personal_count -= take.length; }
      }
      if (!ids.length) continue;
      const pairs = [['utf8', '✓'], ['authenticity_token', f.querySelector('input[name=authenticity_token]')?.value || csrf()]]; ids.forEach((i) => pairs.push(['personal_ids[]', i])); pairs.push(['commit', 'Personal übernehmen']);
      if (await post(f.getAttribute('action'), pairs)) { moved += ids.length; left -= ids.length; { const AU = lsGet('lssbot_ausgleich', {}); AU.used = (AU.used || 0) + (S.testmodus ? 0 : ids.length); lsSet('lssbot_ausgleich', AU); } t.personal_count += ids.length; if (!S.testmodus) rep('verschoben', ids.length); log(`Personal-Ausgleich: ${ids.length} Leute → ${t.caption} (von ${from.join(', ')})${S.testmodus ? ' (Test)' : ''}`, 'ok'); }
    }
    if (moved) { lastStaff = 0; Object.keys(staffSkip).forEach((k) => delete staffSkip[k]); }
    if (force) log(`Personal-Ausgleich: ${moved} verschoben${left === 0 ? ' – Wochen-Kontingent aufgebraucht (Montag wieder 10, mehr nur mit Coins)' : ''}`, moved ? 'ok' : 'warn');
    return moved;
  }
  // ================================================================== Fertig-Meldungen: Erweiterung / Lager / Lehrgang fertig → Meldung + sofort reagieren
  const DONEW = lsGet('lssbot_donewatch', { ext: {}, sch: {} }); let lastDone = 0;
  async function doneWatchTick() {
    if (S.fertigMeldungen === false || Date.now() - lastDone < 300e3) return;
    lastDone = Date.now();
    const [B, sj] = await Promise.all([getJSON('/api/buildings'), getJSON('/api/schoolings').catch(() => null)]);
    const mine = new Set(B.map((b) => b.id)); const ext = {}, fin = [];
    B.forEach((b) => {
      (b.extensions || []).forEach((e, i) => { const k = `${b.id}|${i}|${e.caption}`; if (!e.available) ext[k] = 1; else if (DONEW.ext[k]) fin.push(`🏗 ${e.caption} – ${b.caption}`); });
      (b.storage_upgrades || []).forEach((s, i) => { const k = `${b.id}|L${i}|${s.type_id || ''}`; if (!s.available) ext[k] = 1; else if (DONEW.ext[k]) fin.push(`📦 Lager – ${b.caption}`); });
    });
    const sch = {}; let schFin = [];
    if (sj) {
      ((sj.result) || []).filter((r) => mine.has(r.building_id) && r.running !== false).forEach((r) => { sch[r.id] = `${r.education_title}|${(B.find((b) => b.id === r.building_id) || {}).caption || ''}`; });
      schFin = Object.entries(DONEW.sch || {}).filter(([id]) => !sch[id]).map(([, v]) => { const [t, s] = String(v).split('|'); return `🎓 ${t} – ${s}`; });
    }
    const first = !DONEW.init; DONEW.ext = ext; if (sj) DONEW.sch = sch; DONEW.init = 1; lsSet('lssbot_donewatch', DONEW);
    if (first) return;
    const all = fin.concat(schFin); if (!all.length) return;
    log(`Fertig: ${all.join(' · ')}`, 'ok');
    notify('✅ Fertig', all.slice(0, 12).join('\n') + (all.length > 12 ? `\n… und ${all.length - 12} weitere` : ''));
    // sofort reagieren: Erweiterungen einschalten, Ausgebildete zuweisen, vorgemerkte Käufe nachholen
    nextExtReady = 0; lastStaff = 0; lastShop = 0; Object.keys(staffSkip).forEach((k) => delete staffSkip[k]);
  }
  // ================================================================== Credits-Schutz: nie das letzte eigene Fahrzeug aus einem Verbandseinsatz holen
  function creditsGuard(mid, ids, V) {
    if (S.creditsSchutz === false) return ids;
    const m = (lastMissions || []).find((x) => x.id === +mid); if (!m || m.user_id === GD.userId) return ids;
    const mineHere = V.filter((v) => v.target_type === 'mission' && v.target_id === +mid && [3, 4].includes(v.fms_real));
    if (mineHere.length && [...ids].length >= mineHere.length) {
      const keep = mineHere.find((v) => v.fms_real === 4 && ids.has(v.id)) || mineHere.find((v) => ids.has(v.id));
      if (keep) { ids = new Set([...ids].filter((x) => x !== keep.id)); log(`Credits-Schutz: ${keep.caption} bleibt bei ${m.caption} – sonst wäre kein eigenes Fahrzeug mehr dort`, 'warn'); }
    }
    return ids;
  }
  // ================================================================== Analyse „Bereitschaft“: frei/gesamt je Leitstelle und Bereich
  const BER_CAT = [['Feuerwehr', [0, 18]], ['Rettungsdienst', [2, 5, 12, 20]], ['Polizei', [6, 11, 13, 19, 24, 29]], ['THW', [9]], ['Wasser/Berg', [15, 25, 26, 28]]];
  const BER_KEY = [['RTW', 'ambulances'], ['NEF', 'nef'], ['Löschfz.', 'firetrucks'], ['FuStW', 'police_cars'], ['ELW 1', 'battalion_chief_vehicles']];
  async function renderBereit() {
    const box = ui.wrap && ui.wrap.querySelector('.anal'); if (!box) return;
    box.innerHTML = '<div class="empty">Lade …</div>';
    let B, V; try { [B, V] = await Promise.all([getJSON('/api/buildings'), Date.now() - apiFetchedAt < 30000 && lastApiVehicles.length ? Promise.resolve(lastApiVehicles) : getJSON('/api/vehicles')]); } catch (e) { box.innerHTML = '<div class="empty">Konnte nicht laden.</div>'; return; }
    const bOf = new Map(B.map((b) => [b.id, b])); const ls = B.filter((b) => b.building_type === 7);
    const L = new Map(ls.map((b) => [b.id, { name: b.caption, cat: {}, key: {}, all: 0, free: 0 }])); L.set(0, { name: 'ohne Leitstelle', cat: {}, key: {}, all: 0, free: 0 });
    V.forEach((v) => {
      const b = bOf.get(v.building_id); if (!b) return; const t = training(v.vehicle_type); if (!t.max) return;
      if ((v.assigned_personnel_count || 0) < Math.max(1, t.min || 1)) return; // unbesetzt zählt nicht
      const o = L.get(b.leitstelle_building_id) || L.get(0); const fr = [1, 2].includes(v.fms_real) ? 1 : 0; o.all++; o.free += fr;
      const c = (BER_CAT.find(([, bt]) => bt.includes(b.building_type)) || ['Sonstige'])[0]; const oc = (o.cat[c] = o.cat[c] || [0, 0]); oc[0] += fr; oc[1]++;
      BER_KEY.forEach(([n, k]) => { if (vehForKey(k).map(Number).includes(+v.vehicle_type)) { const ok = (o.key[n] = o.key[n] || [0, 0]); ok[0] += fr; ok[1]++; } });
    });
    const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
    const rows = [...L.values()].filter((o) => o.all).sort((a, b) => b.all - a.all);
    let h = kpi3([pct(rows.reduce((s, o) => s + o.free, 0), rows.reduce((s, o) => s + o.all, 0)) + ' %', 'frei gesamt'], [fmt(rows.reduce((s, o) => s + o.free, 0)), 'Fahrzeuge frei'], [fmt(rows.length), 'Leitstellen']);
    h += rows.map((o) => {
      const cats = Object.entries(o.cat).sort((a, b) => b[1][1] - a[1][1]).map(([c, [f, a]]) => `${c} ${pct(f, a)} % (${f}/${a})`).join(' · ');
      const keys = Object.entries(o.key).map(([n, [f, a]]) => `<span class="${f === 0 ? 'miss' : f <= 2 ? 'drv' : 'ok'}">${n} ${f}</span>`).join(' · ');
      return `<div class="bx"><b>${escH(o.name)}</b><span class="r${pct(o.free, o.all) < 40 ? ' warn' : ''}">${pct(o.free, o.all)} % frei</span><em style="grid-column:1/3;white-space:normal">${cats}</em><em style="grid-column:1/3;white-space:normal">frei: ${keys}</em></div>`;
    }).join('');
    h += `<div class="day-sum">Nur besetzte Fahrzeuge. Frei = Status 1 oder 2. Rot = keiner frei. Stand ${new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div>`;
    box.innerHTML = h;
  }
  // ================================================================== Einkauf „Umbenennen“: Fahrzeuge nach Muster umbenennen (mit Vorschau)
  let renPlan = [];
  const wacheKurz = (c) => { c = String(c || ''); const m = c.match(/^(F\d+|PK \d+|PR|PZSt|PSt|RW|FF|THW|SEG|RHS|BFE|RTH)\b\s*(.*)$/); if (!m) return c; return /\d/.test(m[1]) ? m[1].replace(' ', '') : (m[2] || m[1]); };
  async function renPreview(box) {
    const pat = box.querySelector('.ren-p').value || '{typ}-{nr2} {wache}'; const fl = (box.querySelector('.ren-f').value || '').toLowerCase().trim();
    lsSet('lssbot_ren', { p: pat, f: fl });
    const [B, V] = await Promise.all([getJSON('/api/buildings'), getJSON('/api/vehicles')]); const bOf = new Map(B.map((b) => [b.id, b]));
    const grp = {}; V.slice().sort((a, b) => a.id - b.id).forEach((v) => { const b = bOf.get(v.building_id); if (!b) return; if (fl && !String(b.caption).toLowerCase().includes(fl)) return; (grp[b.id + '|' + v.vehicle_type] = grp[b.id + '|' + v.vehicle_type] || []).push(v); });
    renPlan = [];
    Object.values(grp).forEach((list) => list.forEach((v, i) => { const b = bOf.get(v.building_id);
      const neu = pat.replace(/\{wache\}/g, b.caption).replace(/\{wachekurz\}/g, wacheKurz(b.caption)).replace(/\{typ\}/g, tname(v.vehicle_type)).replace(/\{nr\}/g, list.length > 1 ? String(i + 1) : '').replace(/\{nr2\}/g, String(i + 1)).replace(/\s+/g, ' ').replace(/[\s-]+$/, '').trim().slice(0, 40);
      if (neu && neu !== v.caption) renPlan.push({ id: v.id, alt: v.caption, neu }); }));
    box.querySelector('.ren-l').innerHTML = renPlan.length ? `<div class="day-sum">${renPlan.length} Fahrzeuge würden umbenannt:</div>` + renPlan.slice(0, 60).map((r) => `<div class="bx"><b>${escH(r.neu)}</b><em style="grid-column:1/3">bisher: ${escH(r.alt)}</em></div>`).join('') + (renPlan.length > 60 ? `<div class="day-sum">… und ${renPlan.length - 60} weitere</div>` : '') : '<div class="empty">Nichts zu ändern.</div>';
    box.querySelector('.ren-go').disabled = !renPlan.length; box.querySelector('.ren-go').textContent = `✏️ ${renPlan.length} umbenennen`;
  }
  async function renApply(box) {
    const btn = box.querySelector('.ren-go'); btn.disabled = true; let n = 0;
    for (const r of renPlan) {
      try {
        const d = P(await getText(`/vehicles/${r.id}/edit`)); const inp = d.querySelector('input[name="vehicle[caption]"]'); if (!inp) continue;
        const form = inp.closest('form'); const pairs = [];
        [...form.querySelectorAll('input,select,textarea')].forEach((i) => { if (!i.name || i.disabled || i.type === 'submit' || i.type === 'file') return; if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return; if (i.name === 'vehicle[caption]') return; if (i.tagName === 'SELECT') { const o = i.querySelector('option[selected]') || i.options[i.selectedIndex]; pairs.push([i.name, o ? o.value : '']); return; } pairs.push([i.name, i.value]); });
        pairs.push(['vehicle[caption]', r.neu]);
        if (await post(form.getAttribute('action'), pairs)) n++;
      } catch (e) {}
      btn.textContent = `… ${n}/${renPlan.length}`;
    }
    log(`Umbenannt: ${n} von ${renPlan.length} Fahrzeugen${S.testmodus ? ' (Test)' : ''}`, 'ok'); btn.textContent = `✓ ${n} umbenannt`; renPlan = [];
  }
  function renderRen() {
    const box = ui.wrap && ui.wrap.querySelector('.ren'); if (!box || box.dataset.ok) return; box.dataset.ok = 1;
    const st = lsGet('lssbot_ren', { p: '{typ}-{nr2} {wache}', f: '' });
    box.innerHTML = `<div class="hint" style="margin-bottom:4px">Platzhalter: {wache} {wachekurz} {typ} {nr} (nur bei mehreren gleichen) {nr2} (immer)</div><input class="ren-p" type="text" style="width:100%" value="${escH(st.p)}"><input class="ren-f" type="text" style="width:100%;margin-top:4px" placeholder="nur Wachen mit … im Namen (leer = alle)" value="${escH(st.f)}"><div class="row" style="margin:6px 0"><button class="btn ghost ren-v" style="flex:1">👁 Vorschau</button><button class="btn go ren-go" style="flex:1" disabled>✏️ umbenennen</button></div><div class="ren-l"></div>`;
    box.querySelector('.ren-v').onclick = () => renPreview(box).catch((e) => { box.querySelector('.ren-l').textContent = 'Fehler: ' + e.message; });
    box.querySelector('.ren-go').onclick = () => renApply(box);
  }
  // Text als Datei an den eigenen Telegram-Chat (falls eingerichtet)
  function tgDocument(txt) {
    return new Promise((res) => {
      if (!tgOn()) return res(false);
      const fd = new FormData(); fd.append('chat_id', (S.pushTelegramChat || '').trim()); fd.append('caption', '🩺 LSS-Survivor Diagnose');
      fd.append('document', new Blob([txt], { type: 'text/plain' }), `lss-survivor-diagnose-${today()}.txt`);
      const url = `https://api.telegram.org/bot${(S.pushTelegramToken || '').trim()}/sendDocument`;
      const done = (t) => { try { res(!!JSON.parse(t).ok); } catch (e) { res(false); } };
      if (typeof GM_xmlhttpRequest === 'function') GM_xmlhttpRequest({ method: 'POST', url, data: fd, timeout: 60000, onload: (r) => done(r.responseText), onerror: () => res(false), ontimeout: () => res(false) });
      else fetch(url, { method: 'POST', body: fd }).then((r) => r.text()).then(done, () => res(false));
    });
  }

  const TG_CMDS = [
    ['status', 'Überblick'], ['heute', 'Credits und Einsätze heute/gestern'], ['wartend', 'Einsätze ohne Fahrzeug, mit Teilen-Knopf'],
    ['engpass', 'Größte Engpässe'], ['kauf', 'Offene Kaufvorschläge'], ['lehrgang', 'Laufende Lehrgänge'], ['bau', 'Laufende Erweiterungen'],
    ['zurueck', 'Fahrzeugtyp zurückrufen, z. B. /zurueck MzGW'], ['pause', 'Pause, z. B. /pause 30'], ['bonus', 'Bonus-Tage an|aus, z. B. /bonus an bis 18:00'], ['nacht', 'Nachtmodus an|aus'],
    ['diagnose', 'Diagnose als Datei schicken'], ['stop', 'Bot anhalten'], ['start', 'Bot starten'],
  ];
  const TG_CMDS_V = 'v2933';
  const TG_HELP = 'Befehle:\n' + TG_CMDS.map(([c, d]) => `/${c} – ${d}`).join('\n');
  const hhmm = (t) => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  const repEarned = (d) => (d && d.creditsStart != null && d.creditsEnde != null ? d.creditsEnde - d.creditsStart : null);
  const yday = () => new Date(Date.now() - 864e5).toLocaleDateString('sv-SE');
  function tgHeute() {
    const d = REPORT[today()] || {}, y = REPORT[yday()] || {};
    const dn = DONE[today()] || { ok: 0, cr: 0, miss: [] }, dy = DONE[yday()] || { ok: 0, cr: 0, miss: [] };
    const e = repEarned(d), ey = repEarned(y), cph = creditsPerHour();
    const h = new Date().getHours() + new Date().getMinutes() / 60;
    return `📅 Heute bis ${hhmm(Date.now())} Uhr\n`
      + `Verdient: ${e != null ? fmt(e) + ' Cr' : '–'} · gestern ganzer Tag: ${ey != null ? fmt(ey) + ' Cr' : '–'}\n`
      + `Credits/h: jetzt ${cph != null ? fmt(cph) : '–'} · Ø heute ${e != null && h > 0.5 ? fmt(e / h) : '–'}\n`
      + `Einsätze: ✓ ${dn.ok} · ✗ ${(dn.miss || []).length} verpasst (gestern ✓ ${dy.ok} · ✗ ${(dy.miss || []).length})\n`
      + `Alarme: ${fmt(d.alarme || 0)} · Fahrzeuge geschickt: ${fmt(d.fahrzeuge || 0)}\n`
      + `Käufe: ${d.kaeufe || 0} · Bauten: ${d.bauten || 0} · ausgegeben: ${fmt(d.kaufCredits || 0)} Cr\n`
      + `Lehrgänge gestartet: ${d.ausbildungen || 0} · Personal zugewiesen: ${d.zuweisungen || 0}\n`
      + `Kontostand: ${fmt(liveBalance || 0)} Cr`;
  }
  function waitingOwn() {
    const onWay = new Set((lastApiVehicles || []).filter((v) => v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4)).map((v) => v.target_id));
    return (lastMissions || []).filter((m) => m.user_id === GD.userId && !onWay.has(m.id) && !(m.sw && (+m.sw_start_in || 0) > (+S.swVorlaufS || 0)));
  }
  const missCr = (m) => +m.average_credits || +((GD.missionTypes[String(m.mtid)] || {}).average_credits) || 0;
  function tgWartend() {
    const L = waitingOwn().sort((a, b) => missCr(b) - missCr(a));
    if (!L.length) return { text: '✅ Kein eigener Einsatz wartet gerade ohne Fahrzeug.' };
    const top = L.slice(0, 8);
    const lines = top.map((m, i) => { const r = REASON.get(m.id); const why = r ? (r.txt.split(':').slice(1).join(':').trim() || r.txt) : 'noch nicht geprüft'; return `${i + 1}. ${m.caption} (~${fmt(missCr(m))} Cr)${isShared(m.id) ? ' · 🤝 schon geteilt' : ''}\n   fehlt: ${why.slice(0, 120)}`; });
    const kb = top.filter((m) => !isShared(m.id) && inAllianceArea(m) && !outsideLS(m)).map((m) => [{ text: `🤝 Teilen: ${top.indexOf(m) + 1}. ${m.caption}`.slice(0, 60), callback_data: 'f:' + m.id }]);
    return { text: `⏳ ${L.length} eigene Einsätze ohne eigenes Fahrzeug${L.length > 8 ? ' (die 8 wertvollsten)' : ''}:\n` + lines.join('\n'), kb: kb.length ? kb : null };
  }
  async function tgTeilen(mid) {
    const m = (lastMissions || []).find((x) => x.id === mid);
    if (!m) return 'Einsatz ist nicht mehr offen';
    if (isShared(mid)) return 'Schon im Verband freigegeben';
    if (!inAllianceArea(m) || outsideLS(m)) return 'Liegt außerhalb – wird nie geteilt';
    const ok = await shareMission(m, m.sw ? 'sw' : 'manuell', {});
    if (ok) { log(`Telegram: ${m.caption} im Verband freigegeben`, 'fr'); return 'Freigegeben: ' + m.caption; }
    return shared[mid] === -1 ? 'Nicht erlaubt (Bundesland/Leitstelle)' : shared[mid] === 2 ? 'Kein Freigabe-Knopf – evtl. schon geteilt' : 'Ging gerade nicht (Limit pro Stunde oder Land unbekannt)';
  }
  const normT = (x) => String(x || '').toLowerCase().replace(/[\s\-\/().]/g, '');
  function tgZurueckFrage(arg) {
    const q = normT(arg);
    if (!q) return { text: 'Bitte einen Fahrzeugtyp angeben, z. B. /zurueck MzGW' };
    const present = [...new Set((lastApiVehicles || []).map((v) => +v.vehicle_type))];
    let types = present.filter((t) => normT(tname(t)) === q);
    if (!types.length) types = present.filter((t) => normT(tname(t)).includes(q));
    const names = [...new Set(types.map(tname))];
    if (!types.length) return { text: `Keinen Fahrzeugtyp „${arg}“ gefunden.` };
    if (names.length > 1) return { text: `„${arg}“ passt auf mehrere Typen: ${names.slice(0, 10).join(', ')}. Bitte genauer, z. B. /zurueck ${names[0]}` };
    const vs = (lastApiVehicles || []).filter((v) => types.includes(+v.vehicle_type) && v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4));
    if (!vs.length) return { text: `Kein ${names[0]} ist gerade im Einsatz.` };
    const ms = new Set(vs.map((v) => v.target_id)).size;
    return { text: `${vs.length}× ${names[0]} an ${ms} Einsatz${ms > 1 ? 'stellen' : 'stelle'} zurückrufen?`, kb: [[{ text: `↩️ Ja, ${vs.length}× ${names[0]} zurück`.slice(0, 60), callback_data: 'z:' + types.join(',') }]] };
  }
  async function tgZurueck(types) {
    if (!types.length) return 'Kein Typ';
    const V = await getJSON('/api/vehicles');
    const vs = V.filter((v) => types.includes(+v.vehicle_type) && v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4));
    if (!vs.length) return 'Keins mehr im Einsatz';
    const byM = {}; vs.forEach((v) => (byM[v.target_id] = byM[v.target_id] || new Set()).add(v.id));
    Object.keys(byM).forEach((mid) => { byM[mid] = creditsGuard(mid, byM[mid], V); if (!byM[mid].size) delete byM[mid]; });
    let n = 0;
    for (const [mid, ids] of Object.entries(byM)) {
      try {
        const d = P(await getText('/missions/' + mid));
        const links = [...new Set([...d.querySelectorAll('a[href*="/backalarm"]')].map((a) => (a.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, '')).filter((h) => ids.has(+((h.match(/^\/vehicles\/(\d+)\/backalarm/) || [])[1]))))];
        for (const h of links) if (await act(h)) n++;
      } catch (e) {}
    }
    log(`Telegram: ${n}× ${tname(types[0])} zurückgerufen`, 'ok');
    return n ? `${n}× ${tname(types[0])} zurückgerufen` : 'Ging nicht – Fahrzeuge evtl. schon auf dem Rückweg';
  }
  async function bauSnap() {
    const [b, sj] = await Promise.all([getJSON('/api/buildings'), getJSON('/api/schoolings').catch(() => null)]);
    const names = new Map((b || []).map((x) => [x.id, x.caption || '?']));
    const ext = [];
    (b || []).forEach((x) => (x.extensions || []).forEach((e) => { if (e.available) return; ext.push({ k: x.id + '|' + (e.type_id != null ? e.type_id : e.caption), bid: x.id, bname: x.caption || '?', ext: e.caption || 'Erweiterung', t: parseT(e.available_at) }); }));
    ext.sort((x, y) => (x.t || 9e15) - (y.t || 9e15));
    const runs = ((sj && sj.result) || []).filter((r) => r.running !== false && names.has(r.building_id)).map((r) => ({ id: r.id, bname: names.get(r.building_id), title: r.education_title || 'Lehrgang', t: parseT(r.finish_time) }));
    runs.sort((x, y) => (x.t || 9e15) - (y.t || 9e15));
    return { b, ext, runs, sOk: !!sj };
  }
  const leftTxt = (t) => (t ? `${bauLeft(t).replace(/^noch /, '')} (${bauWhen(t)})` : 'Zeit unbekannt');
  async function tgLehrgang() {
    const s = await bauSnap();
    if (!s.sOk) return 'Lehrgänge konnten nicht geladen werden.';
    if (!s.runs.length) return '🎓 Gerade läuft kein Lehrgang an deinen Schulen.';
    return `🎓 ${s.runs.length} laufende Lehrgänge:\n` + s.runs.slice(0, 25).map((r) => `• ${r.title} – ${r.bname}: ${leftTxt(r.t)}`).join('\n');
  }
  async function tgBau() {
    const s = await bauSnap();
    if (!s.ext.length) return '🏗 Gerade wird keine Erweiterung gebaut.';
    return `🏗 ${s.ext.length} Erweiterungen im Bau:\n` + s.ext.slice(0, 25).map((e) => `• ${e.ext} – ${e.bname}: ${leftTxt(e.t)}`).join('\n') + '\n(Ausbaustufen der Wachen zeigt die Spiel-API nicht an.)';
  }
  // Fertig-Meldungen (Lehrgänge, Erweiterungen) und Wochenbericht – alle 10 Min. im aktiven Tab
  let FIN = lsGet('lssbot_fin', null);
  async function finTick() {
    if (!running || !pushOn()) return;
    const s = await bauSnap();
    const ext = {}, sch = {}; s.ext.forEach((e) => (ext[e.k] = [e.bname, e.ext])); s.runs.forEach((r) => (sch[r.id] = [r.bname, r.title, r.t]));
    if (FIN && FIN.ext) {
      const out = [];
      const avail = new Set(); (s.b || []).forEach((x) => (x.extensions || []).forEach((e) => { if (e.available) avail.add(x.id + '|' + (e.type_id != null ? e.type_id : e.caption)); }));
      Object.entries(FIN.ext).forEach(([k, [bn, en]]) => { if (!ext[k] && avail.has(k)) out.push(`🏗 ${en} – ${bn}`); });
      if (s.sOk) Object.entries(FIN.sch || {}).forEach(([id, [bn, ti, t]]) => { if (!sch[id] && (!t || t < Date.now() + 10 * 60e3)) out.push(`🎓 ${ti} – ${bn}`); });
      if (out.length) { push('✅ Fertig', out.slice(0, 20).join('\n') + (out.length > 20 ? `\n… und ${out.length - 20} weitere` : '')); log('Fertig: ' + out.join(' · '), 'ok'); }
    }
    FIN = { ext, sch: s.sOk ? sch : ((FIN && FIN.sch) || {}) }; lsSet('lssbot_fin', FIN);
  }
  function weekKey(d0) { const d = new Date(d0); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7)); const w1 = new Date(d.getFullYear(), 0, 4); return d.getFullYear() + '-W' + (1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7)); }
  function weekReport() {
    const days = (from, n) => Array.from({ length: n }, (_, i) => new Date(Date.now() - (from + i) * 864e5).toLocaleDateString('sv-SE'));
    const sum = (ds) => ds.reduce((o, k) => { const d = REPORT[k] || {}, e = repEarned(d), dn = DONE[k] || {}; if (e != null) { o.cr += e; o.nd++; } o.al += d.alarme || 0; o.ka += d.kaeufe || 0; o.ba += d.bauten || 0; o.kc += d.kaufCredits || 0; o.ok += dn.ok || 0; o.mi += (dn.miss || []).length; return o; }, { cr: 0, nd: 0, al: 0, ka: 0, ba: 0, kc: 0, ok: 0, mi: 0 });
    const w = sum(days(0, 7)), p = sum(days(7, 7));
    w.lu = days(0, 7).reduce((a, k) => a + ((REPORT[k] || {}).luecken || 0), 0);
    const vbAgg = {}; days(0, 7).forEach((k) => Object.entries(VBWEEK[k] || {}).forEach(([n, c]) => (vbAgg[n] = (vbAgg[n] || 0) + c)));
    const vbTop = Object.entries(vbAgg).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([n, c]) => `• ${n}: ${c}×`);
    const diff = p.nd >= 5 && p.cr > 0 && w.nd >= 5 ? ` (${w.cr >= p.cr ? '+' : ''}${Math.round((w.cr / p.cr - 1) * 100)} % zur Vorwoche)` : '';
    const top = Object.keys(ENG).filter((k) => ENG[k] > 0).sort((a, b) => engValue(b) - engValue(a)).slice(0, 5).map((k) => `• ${keyLabel(k)}: ${ENG[k]}× gefehlt, ~${fmt(Math.round((ENGC[k] || 0) / 1000))}k Cr entgangen${engNearCache[k] ? ' (am meisten bei ' + engNearCache[k] + ')' : ''}`);
    const vs = VORSCHAU.slice().sort((a, b) => (+b.fehlt || 0) - (+a.fehlt || 0)).slice(0, 3).map((x) => `• ${x.typ} an ${x.wache} (${fmt(x.preis)} Cr)`);
    return [
      `Verdient: ${fmt(w.cr)} Cr in ${w.nd} Tagen${w.nd ? ' · Ø ' + fmt(w.cr / w.nd) + '/Tag' : ''}${diff}`,
      `Einsätze: ✓ ${fmt(w.ok)} · ✗ ${fmt(w.mi)} verpasst · Alarme ${fmt(w.al)}`,
      `Ausgegeben: ${fmt(w.kc)} Cr (${w.ka} Käufe, ${w.ba} Bauten)`,
      `Neu geladen: ${lsGet('lssbot_wdlog', []).filter((t) => t > Date.now() - 7 * 864e5).length}×`,
      top.length ? 'Größte Engpässe:\n' + top.join('\n') : 'Keine Engpässe.',
      vs.length ? 'Lohnt sich als Nächstes:\n' + vs.join('\n') : '',
      vbTop.length ? 'Dem Verband fehlte am häufigsten:\n' + vbTop.join('\n') : '',
      (w.lu ? `Lückenfüller: ${w.lu}× Verbandseinsätze fertig gemacht` : ''),
    ].filter(Boolean).join('\n');
  }
  function nightSummary() {
    const von = +S.nachtVon || 1, now = new Date();
    const st = new Date(now); st.setHours(von, 0, 0, 0); if (st > now) st.setDate(st.getDate() - 1);
    const t0 = st.getTime();
    const smp = (STAT.samples || []).filter((x) => x[0] >= t0);
    const cr = smp.length >= 2 ? smp[smp.length - 1][2] - smp[0][2] : null;
    let ok = 0; for (let t = t0; t < Date.now(); t += 3600e3) { const d = DONE[dayKey(t)]; if (d && d.h) ok += d.h[new Date(t).getHours()] || 0; }
    const kf = KAUF.filter((x) => x.t >= t0);
    const wd = lsGet('lssbot_wdlog', []).filter((t) => t >= t0).length;
    return `Nacht seit ${von} Uhr: ${cr != null ? '+' + fmt(cr) + ' Cr' : 'keine Daten'} · ✓ ${ok} Einsätze · ${kf.length} Käufe${wd ? ` · ${wd}× neu geladen` : ' · lief durch'}${running ? '' : ' · ⚠️ Bot steht'}`;
  }
  setInterval(async () => {
    try {
      { const lk = tabLock(); if (lk && lk.id !== TAB_ID && Date.now() - lk.t < 45000) return; }
      await finTick();
      const n = new Date();
      if (running && pushOn() && S.pushWochenbericht !== false && n.getDay() === 0 && n.getHours() >= 20 && lsGet('lssbot_week_rep', '') !== weekKey(n)) {
        lsSet('lssbot_week_rep', weekKey(n));
        const txt = weekReport(); push('📆 Wochenbericht', txt, true); log('Wochenbericht: ' + txt.replace(/\n/g, ' · '), 'ok');
      }
    } catch (e) {}
  }, 10 * 60e3);
  // Pause (/pause): danach von selbst weiter
  setInterval(() => { const pu = +lsGet('lssbot_pause_until', 0) || 0; if (pu && Date.now() >= pu && !running) { localStorage.removeItem('lssbot_pause_until'); log('Pause vorbei – Bot läuft wieder', 'ok'); start(true); if (tgOn()) tgSend('▶️ Pause vorbei – Bot läuft wieder.'); } }, 30e3);
  let tgBusy = false;
  async function tgPoll() {
    if (!tgOn() || S.tgBefehle === false || tgBusy) return;
    { const lk = tabLock(); if (!running && lk && lk.id !== TAB_ID && Date.now() - lk.t < 45000) return; } // zweiter Tab: Befehle nur im aktiven Tab
    tgBusy = true;
    try {
      if (lsGet('lssbot_tg_cmds', '') !== TG_CMDS_V) { const rr = await tgApi('setMyCommands', { commands: TG_CMDS.map(([command, description]) => ({ command, description })) }); if (rr && rr.ok) lsSet('lssbot_tg_cmds', TG_CMDS_V); }
      const off = +lsGet('lssbot_tg_offset', 0) || 0;
      const r = await tgApi('getUpdates', { offset: off + 1, timeout: 25, allowed_updates: ['message', 'callback_query'] });
      if (!r || !r.ok) return;
      for (const u of r.result || []) {
        lsSet('lssbot_tg_offset', u.update_id);
        const chat = String((u.message && u.message.chat && u.message.chat.id) || (u.callback_query && u.callback_query.message && u.callback_query.message.chat.id) || '');
        if (chat !== (S.pushTelegramChat || '').trim()) continue; // nur dein eigener Chat
        if (u.callback_query) {
          const cq = u.callback_query; const [a, id] = String(cq.data || '').split(':');
          const x = VORSCHAU.find((e) => String(e.t) === id);
          let ans = 'Nicht mehr offen';
          if (a === 'f') ans = await tgTeilen(+id);
          else if (a === 'z') ans = await tgZurueck(String(id || '').split(',').map(Number).filter(Boolean));
          else if (x && a === 'k') { const ok = await approveEntry(x); ans = ok === false ? 'Kauf ging nicht – im Protokoll nachsehen' : `Gekauft: ${x.typ}`; }
          else if (x && a === 'a') { rejectEntry(x); ans = `Abgelehnt: ${x.typ}`; }
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: ans.slice(0, 190) });
          if (cq.message) await tgApi('editMessageText', { chat_id: chat, message_id: cq.message.message_id, text: (cq.message.text || '') + '\n→ ' + ans });
          continue;
        }
        const t = String((u.message && u.message.text) || '').trim().toLowerCase();
        if (/^\/(status|s)\b/.test(t)) await tgSend(tgStatus());
        else if (/^\/stop\b/.test(t)) { localStorage.removeItem('lssbot_pause_until'); if (running) stop(); await tgSend('⏹ Bot gestoppt.'); log('Telegram: Bot gestoppt', 'warn'); }
        else if (/^\/start\b/.test(t)) { if (!running) start(false); await tgSend('▶️ Bot läuft.'); log('Telegram: Bot gestartet', 'ok'); }
        else if (/^\/nacht\b/.test(t)) { const on = /\ban\b|on/.test(t) ? true : /\baus\b|off/.test(t) ? false : !S.nachtModus; S.nachtModus = on; save(); syncFields(); await tgSend(`🌙 Nachtmodus ${on ? 'an' : 'aus'} (${S.nachtVon}–${S.nachtBis} Uhr)`); log('Telegram: Nachtmodus ' + (on ? 'an' : 'aus'), 'ok'); }
        else if (/^\/alt\b/.test(t)) { if (/\ban\b|on/.test(t)) S.altModus = true; else if (/\baus\b|off/.test(t)) S.altModus = false; save(); try { renderAlt(); } catch (e) {} const ids = Object.keys(ALT); await tgSend(`🕰 Alteinsatz-Modus ${S.altModus ? 'AN' : 'aus'} – ${ids.length} offen${ids.length ? ':\n' + ids.slice(0, 20).map((id) => '• ' + ALT[id].c).join('\n') : ''}`); log('Telegram: Alteinsatz-Modus ' + (S.altModus ? 'an' : 'aus'), 'ok'); }
        else if (/^\/engpass/.test(t)) await tgSend(tgEng());
        else if (/^\/diag/.test(t)) { const txt = await diagnose(); if (!(await tgDocument(txt))) await tgSend(txt.slice(0, 3900)); }
        else if (/^\/(kauf|kaeufe|käufe)/.test(t)) { if (!VORSCHAU.length) await tgSend('Keine offenen Kaufvorschläge.'); else for (const x of VORSCHAU.slice(0, 5)) tgOffer(x); }
        else if (/^\/bonus\b/.test(t)) {
          const raw = String(u.message.text || '').trim();
          if (/\baus\b|off/i.test(raw)) { S.bonusTage = false; S.bonusBis = ''; save(); syncFields(); await tgSend('Bonus-Tage aus – normale Freigabe-Regeln.'); log('Telegram: Bonus-Tage aus', 'ok'); }
          else if (/\ban\b|on/i.test(raw)) { const b = (raw.match(/bis\s+(.+)$/i) || [])[1] || ''; S.bonusTage = true; S.bonusSeit = Date.now(); S.bonusBis = b.trim(); save(); syncFields(); const e = bonusEnd(); await tgSend(`🎉 Bonus-Tage an${e ? ' bis ' + new Date(e).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' Uhr' : ' (bis /bonus aus)'}\nAlle Einsätze außer reinem RD werden freigegeben, offen 30 Min. bis 5000 Cr, darüber 1,5 Std.`); log('Telegram: Bonus-Tage an' + (e ? ' bis ' + new Date(e).toLocaleString('de-DE') : ''), 'ok'); }
          else { const e = bonusEnd(); await tgSend(bonusOn() ? `🎉 Bonus-Tage laufen${e ? ' bis ' + new Date(e).toLocaleString('de-DE') : ''}.` : 'Bonus-Tage sind aus. Einschalten: /bonus an bis 18:00'); }
        }
        else if (/^\/heute\b/.test(t)) await tgSend(tgHeute());
        else if (/^\/wartend\b/.test(t)) { const w = tgWartend(); await tgSend(w.text, w.kb ? { reply_markup: { inline_keyboard: w.kb } } : undefined); }
        else if (/^\/(zur(ü|u|ue)ck)\b/.test(t)) { const w = tgZurueckFrage(String(u.message.text || '').trim().replace(/^\/\S+\s*/, '')); await tgSend(w.text, w.kb ? { reply_markup: { inline_keyboard: w.kb } } : undefined); }
        else if (/^\/lehrgang/.test(t)) await tgSend(await tgLehrgang());
        else if (/^\/bau\b/.test(t)) await tgSend(await tgBau());
        else if (/^\/pause\b/.test(t)) { const mn = Math.max(1, Math.min(1440, parseInt((t.match(/\d+/) || ['30'])[0], 10) || 30)); if (running) stop(); lsSet('lssbot_pause_until', Date.now() + mn * 60e3); await tgSend(`⏸ Bot pausiert für ${mn} Min. – startet um ${new Date(Date.now() + mn * 60e3).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr wieder von selbst. /start startet sofort.`); log(`Telegram: Pause für ${mn} Min.`, 'warn'); }
        else await tgSend(TG_HELP);
      }
    } catch (e) {} finally { tgBusy = false; }
  }
  setInterval(() => { tgPoll(); }, 30000);
  // Warnungen: Einbruch beim Verdienst, viele wartende Einsätze; morgens gesammelte Nachtmeldungen
  let tgWarnAt = { cph: 0, wait: 0 };
  setInterval(() => {
    try {
      if (!pushOn()) return;
      { const lk = tabLock(); if (!running && lk && lk.id !== TAB_ID && Date.now() - lk.t < 45000) return; }
      if (!pushQuiet() && PUSHQ.length) { const q = PUSHQ.splice(0); lsSet('lssbot_pushq', PUSHQ); push('🌅 Über Nacht (' + q.length + ')', q.map(([t, ti, tx]) => `${new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} ${ti}: ${tx}`).join('\n').slice(0, 3500), true); }
      if (!running || S.pushWarnungen === false) return;
      const s = STAT.samples || []; if (s.length < 30) return;
      const avg = (s[s.length - 1][2] - s[0][2]) / ((s[s.length - 1][0] - s[0][0]) / 3600e3);
      const cph = creditsPerHour();
      if (avg > 100000 && cph != null && cph < avg * 0.5 && Date.now() - tgWarnAt.cph > 3 * 3600e3) { tgWarnAt.cph = Date.now(); push('📉 Verdienst eingebrochen', `Letzte Stunde ${fmt(cph)} Cr/h – Schnitt der letzten 24 Std. ${fmt(avg)} Cr/h. Bitte mal nachsehen.`); }
      // wirklich ohne eigenes Fahrzeug (vehicle_state 0 heißt nur „noch nicht alles da“ – auch mit Fahrzeugen vor Ort)
      const onWay = new Set((lastApiVehicles || []).filter((v) => v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4)).map((v) => v.target_id));
      const waitL = (lastMissions || []).filter((m) => m.user_id === GD.userId && !onWay.has(m.id) && !(m.sw && (+m.sw_start_in || 0) > (+S.swVorlaufS || 0)));
      const wait = waitL.length;
      if (wait > (+S.pushWarteAb || 60) && Date.now() - tgWarnAt.wait > 3 * 3600e3) {
        tgWarnAt.wait = Date.now();
        const cnt = {}; waitL.forEach((m) => { const r = REASON.get(m.id); if (!r) return; (r.txt.split(':').slice(1).join(':') || '').split(',').forEach((x) => { const k = x.replace(/^\s*\d+×\s*/, '').replace(/\(.*\)/, '').trim(); if (k) cnt[k] = (cnt[k] || 0) + 1; }); });
        const top = Object.entries(cnt).sort((a2, b2) => b2[1] - a2[1]).slice(0, 4).map(([k, n]) => `${k} (${n}×)`).join(', ');
        const cr = waitL.reduce((s2, m) => s2 + (+m.average_credits || 0), 0);
        push('⏳ Viele Einsätze warten', `${wait} eigene Einsätze ohne eigenes Fahrzeug (zus. ~${fmt(Math.round(cr / 1000))}k Credits).${top ? ' Fehlt vor allem: ' + top + '.' : ''}`);
      }
    } catch (e) {}
  }, 300000);
  function notify(title, text) {
    push(title, text);
    if (!S.benachrichtigen) return;
    try {
      if (typeof GM_notification === 'function') { GM_notification({ title, text, timeout: 15000 }); return; }
      if ('Notification' in window) {
        if (Notification.permission === 'granted') new Notification(title, { body: text });
        else if (Notification.permission !== 'denied') Notification.requestPermission();
      }
    } catch (e) {}
  }

  // ================================================================== Live-Ereignisse (Sprechwünsche, neue/ausgebreitete Einsätze, Kontostand)
  const UW = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const qSpeech = new Map(), qMission = new Set();
  function hookFn(name, fn) {
    const orig = UW[name];
    if (typeof orig !== 'function' || orig.__lssbot) return;
    const wrapped = function () { try { fn.apply(null, arguments); } catch (e) {} return orig.apply(this, arguments); };
    wrapped.__lssbot = true; wrapped.__lssbotSw = !!orig.__lssbotSw;
    UW[name] = wrapped;
  }
  // ================================================================== Sprechwunsch-Admin: Besitzer und Wartezeit an [Verband]-Sprechwünschen
  // Die Wartezeit zählt ab dem Moment, in dem der Sprechwunsch im Funk ankommt. War er beim Laden der Seite schon offen,
  // ist der Beginn unbekannt – dann steht „≥“ davor. Die Zeiten bleiben über ein Neuladen erhalten.
  const SWI = lsGet('lssbot_swinfo', {}); // Fahrzeug-ID -> { u: Besitzer, uid, t: seit, x: Beginn unbekannt, g: verschwunden seit }
  const swOwnerQ = new Set(); let swOwnerBusy = false, swSavedAt = 0, swUsersAt = 0, swActing = false;
  const swDone = new Map(); // Fahrzeug-ID -> geprüft „kein Status 5 mehr“ (alte Funkmeldung) – 30 Min. nicht erneut prüfen
  function swSeen(vid, uid, exact) {
    let e = SWI[vid];
    if (!e) e = SWI[vid] = { t: Date.now(), x: !exact };
    else if (exact && e.g) { e.t = Date.now(); e.x = false; } // war weg und ist neu gekommen: neuer Sprechwunsch
    delete e.g;
    if (uid) { e.uid = uid; if (!e.u) e.u = uid === GD.userId ? (GD.userName || null) : (VB_USERS[uid] || null); }
    return e;
  }
  function swMsg(t) {
    if (!(S.swAnzeige || S.swAdmin) || !t || !t.id) return;
    if (GD.userId && t.user_id === GD.userId) return; // eigene Sprechwünsche erledigt der Bot selbst
    if (+t.fms_real === 5 || +t.fms === 5) { swDone.delete(t.id); swSeen(t.id, t.user_id, true); }
    else if (SWI[t.id]) delete SWI[t.id]; // Sprechwunsch erledigt
  }
  function swHook() {
    const o = UW.radioMessage;
    if (typeof o !== 'function' || o.__lssbotSw) return;
    const w = function (t) { try { swMsg(t); } catch (e) {} return o.apply(this, arguments); };
    w.__lssbotSw = true; w.__lssbot = !!o.__lssbot;
    UW.radioMessage = w;
  }
  const swDur = (min) => (min < 60 ? min + ' Min.' : Math.floor(min / 60) + ' Std. ' + (min % 60) + ' Min.');
  function swRender() {
    const now = Date.now();
    if (!S.swAnzeige) document.querySelectorAll('.lssbot-swi').forEach((x) => x.remove());
    if (!S.swAnzeige && !S.swAdmin) return;
    const present = new Set();
    document.querySelectorAll('#radio_messages_important li, #radio_messages li').forEach((li) => {
      if (!/\[Verband\]\s*Sprechwunsch/.test(li.textContent)) return;
      const a = li.querySelector('a[href*="/vehicles/"]'); if (!a) return;
      const vid = +((a.getAttribute('href').match(/vehicles\/(\d+)/) || [])[1]); if (!vid) return;
      const dn = swDone.get(vid);
      if (!SWI[vid] && dn && dn.t > now - 1800e3) { // alte Meldung, Fahrzeug längst weiter: blass darstellen und markieren
        li.style.opacity = '.4';
        let sp = li.querySelector('.lssbot-swi');
        if (!sp) { sp = document.createElement('span'); sp.className = 'lssbot-swi'; sp.style.cssText = 'margin-left:6px;font-size:11px;white-space:nowrap'; li.appendChild(sp); }
        sp.textContent = `✓ erledigt${dn.fms ? ' (jetzt Status ' + dn.fms + ')' : ''}`; sp.title = 'Alte Funkmeldung – das Fahrzeug hat keinen Sprechwunsch mehr.'; sp.style.color = '#9ccc65'; sp.style.fontWeight = '';
        return;
      }
      li.style.opacity = '';
      present.add(vid);
      const e = SWI[vid] || swSeen(vid, 0, false);
      delete e.g;
      if (!e.u) swOwnerQ.add(vid);
      if (!e.cap) e.cap = (a.textContent || '').trim();
      if (!S.swAnzeige) return;
      const min = Math.max(0, Math.floor((now - e.t) / 60e3));
      let sp = li.querySelector('.lssbot-swi');
      if (!sp) { sp = document.createElement('span'); sp.className = 'lssbot-swi'; sp.style.cssText = 'margin-left:6px;font-size:11px;white-space:nowrap'; li.appendChild(sp); }
      sp.textContent = `👤 ${e.u || '…'} · ⏱ ${e.x ? '≥ ' : ''}${swDur(min)}`;
      sp.title = e.x ? 'War beim Laden der Seite schon offen – die echte Wartezeit ist länger.' : 'offen seit ' + new Date(e.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr';
      sp.style.color = min >= 60 ? '#ef4444' : min >= 30 ? '#f59e0b' : '';
      sp.style.fontWeight = min >= 30 ? '700' : '';
    });
    // nicht mehr in der Liste: nach 10 Min. vergessen (kurzes Verschwinden, z. B. beim Neuaufbau der Liste, schadet nicht)
    Object.keys(SWI).forEach((k) => { if (present.has(+k)) return; const e = SWI[k]; if (e.fms === 5 && now - (e.chk || 0) < 300e3) return; e.g = e.g || now; if (now - e.g > 600e3) delete SWI[k]; });
    if (now - swSavedAt > 30e3) { swSavedAt = now; lsSet('lssbot_swinfo', SWI); }
  }
  // Fahrzeugseite lesen: Besitzer, Status, Einsatz und ob du entlassen darfst (nur wenn der Besitzer offline ist)
  async function swReadVehicle(vid) {
    const e = SWI[vid]; if (!e) return;
    const d = P(await getText('/vehicles/' + vid));
    e.chk = Date.now();
    const fmsTxt = ((d.querySelector('#vehicle-attr-fms') || {}).textContent || '').trim();
    e.fms = +((fmsTxt.match(/\d+/) || [])[0] || 0);
    const row = [...d.querySelectorAll('tr, dt, div')].find((x) => /^\s*Besitzer\b/.test(x.textContent || '') && x.querySelector('a[href*="/profile/"]'));
    const own = (row || d).querySelector('a[href*="/profile/"]'); if (own) e.u = own.textContent.trim();
    const rel = [...d.querySelectorAll('a[href]')].find((a) => new RegExp(`/vehicles/${vid}/(patient|gefangener)/-1$`).test(a.getAttribute('href')));
    e.rel = rel ? rel.getAttribute('href') : '';
    e.relTxt = rel ? rel.textContent.trim().replace(/\s+/g, ' ') : '';
    e.msg = [...d.querySelectorAll('.alert')].map((x) => x.textContent.trim().replace(/\s+/g, ' ')).join(' ').slice(0, 160);
    const m = [...d.querySelectorAll('a[href*="/missions/"]')].find((a) => /\/missions\/\d+$/.test(a.getAttribute('href')));
    e.mid = m ? +m.getAttribute('href').match(/(\d+)$/)[1] : (e.mid || 0); e.mis = m ? m.textContent.trim() : (e.mis || '');
    const h1 = d.querySelector('h1'); if (h1 && h1.textContent.trim()) e.cap = h1.textContent.trim().replace(/\s+/g, ' ');
    if (e.fms && e.fms !== 5) { delete SWI[vid]; swDone.set(vid, { t: Date.now(), fms: e.fms }); } // längst erledigt – alte Meldung im Funk
  }
  async function swOwners() {
    if (swOwnerBusy || !(S.swAnzeige || S.swAdmin)) return;
    swOwnerBusy = true;
    try {
      if (!Object.keys(VB_USERS).length && Date.now() - swUsersAt > 600e3) {
        swUsersAt = Date.now();
        try { const j = await getJSON('/api/allianceinfo'); (j.users || []).forEach((x) => { if (x && x.id != null) VB_USERS[x.id] = x.name; }); } catch (e) {}
      }
      // ohne Admin-Fenster: nur fehlende Besitzer nachschlagen; mit Fenster: alle offenen regelmäßig prüfen (älteste Prüfung zuerst)
      const now = Date.now();
      const due = S.swAdmin
        ? Object.keys(SWI).map(Number).filter((v) => now - (SWI[v].chk || 0) > (SWI[v].rel ? 60e3 : 120e3)).sort((a, b) => (SWI[a].chk || 0) - (SWI[b].chk || 0))
        : [...swOwnerQ].filter((v) => SWI[v] && !SWI[v].u);
      swOwnerQ.clear();
      for (const vid of due.slice(0, 12)) {
        const e = SWI[vid]; if (!e) continue;
        if (!S.swAdmin && e.uid && VB_USERS[e.uid]) { e.u = VB_USERS[e.uid]; continue; }
        try { await swReadVehicle(vid); } catch (err) {}
        await sleep(400);
      }
    } finally { swOwnerBusy = false; }
    swRender(); renderSwAdmin();
  }
  // ---------- Fenster „Sprechwünsche“ (neben dem Bot) ----------
  let swRoot = null, swBulkArm = 0; const swUi = lsGet('lssbot_swadmin_ui', { open: true });
  async function swRelease(vid) {
    const e = SWI[vid]; if (!e || !e.rel) return false;
    try { await getText(e.rel, true); } catch (err) { return false; }
    await sleep(600);
    try { await swReadVehicle(vid); } catch (err) {}
    const ok = !SWI[vid] || SWI[vid].fms !== 5;
    log(ok ? `Sprechwunsch-Admin: ${e.cap || vid} von ${e.u || '?'} entlassen` : `Sprechwunsch-Admin: ${e.cap || vid} – Entlassen hat nicht geklappt`, ok ? 'fr' : 'warn');
    if (ok) { delete SWI[vid]; swDone.set(vid, { t: Date.now(), fms: 0 }); }
    return ok;
  }
  function renderSwAdmin() {
    if (!S.swAdmin) { if (swRoot) swRoot.host.style.display = 'none'; return; }
    if (swActing) return; // während des Entlassens nicht neu zeichnen
    if (!swRoot) {
      const host = document.createElement('div'); host.id = 'lssbot-swadmin'; host.style.cssText = 'position:fixed;z-index:99997;';
      document.body.appendChild(host); swRoot = host.attachShadow({ mode: 'open' });
    }
    const host = swRoot.host; host.style.display = '';
    // neben das Bot-Fenster setzen (rechts davon, sonst links)
    let swMaxH = '60vh', swDockH = 0;
    try {
      const mo = document.getElementById('map');
      if (ui.isDocked && ui.isDocked() && mo) { // angedockt: rechter Teil der Kartenkachel, gleiche Höhe wie die anderen Kacheln
        const r = mo.getBoundingClientRect();
        host.style.left = (r.right - 360) + 'px'; host.style.top = r.top + 'px'; host.style.zIndex = '5';
        swDockH = r.height;
      } else {
        const r = ui.wrap.getBoundingClientRect(); const W = 360;
        const left = r.right + 8 + W < innerWidth ? r.right + 8 : Math.max(8, r.left - W - 8);
        host.style.left = Math.round(left) + 'px'; host.style.top = Math.max(8, Math.round(r.top)) + 'px'; host.style.zIndex = '99997';
      }
    } catch (err) { host.style.right = '400px'; host.style.top = '60px'; }
    const e = (v) => String(v == null ? '' : v).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
    const now = Date.now();
    const list = Object.entries(SWI).map(([k, x]) => [+k, x]).filter(([, x]) => x.fms === 5 || !x.chk).sort((a, b) => a[1].t - b[1].t);
    const open = list.filter(([, x]) => x.fms === 5), unchecked = list.length - open.length;
    const relN = open.filter(([, x]) => x.rel).length;
    const oldN = [...swDone.values()].filter((d) => d.t > now - 1800e3).length;
    const dur = (x) => (x.x ? '≥ ' : '') + swDur(Math.max(0, Math.floor((now - x.t) / 60e3)));
    const col = (x) => { const m = (now - x.t) / 60e3; return m >= 60 ? '#ef4444' : m >= 30 ? '#f59e0b' : '#9fb3c8'; };
    if (swBulkArm && now - swBulkArm > 8000) swBulkArm = 0;
    swRoot.innerHTML = `<style>
      .w{width:360px;font:12px/1.35 system-ui,sans-serif;color:#e8eef5;background:#16202b;border:1px solid #2f6db5;border-radius:8px;box-shadow:0 4px 18px #0008;overflow:hidden}
      .hd{display:flex;align-items:center;gap:6px;padding:6px 8px;background:#1d2a38;cursor:pointer;font-weight:600}
      .w.dk{box-sizing:border-box;height:${swDockH}px;display:flex;flex-direction:column;background:#151f2b;border-color:#2a3b50;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.45);font:13px/1.45 Inter,"Segoe UI",system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif;color:#e6edf5}
      .w.dk .hd{flex:none;height:46px;box-sizing:border-box;background:#1b2838;border-bottom:1px solid #2a3b50;padding:0 15px;font-size:13px;font-weight:600;letter-spacing:.2px;cursor:default}
      .w.dk .bd{flex:1;min-height:0;max-height:none;padding:4px 15px}.w.dk .it{padding:8px 0;border-bottom-color:#ffffff10}.w.dk .ft{flex:none;padding:8px 15px;border-top-color:#2a3b50}
      .w.dk button{border-radius:6px;background:#223246;border:1px solid #2a3b50;padding:3px 9px}.w.dk button.r{background:#b91c1c;border-color:#b91c1c}
      .w.dk .bd::-webkit-scrollbar{width:8px}.w.dk .bd::-webkit-scrollbar-thumb{background:#2f4257;border-radius:8px}.w.dk .bd{scrollbar-width:thin;scrollbar-color:#2f4257 transparent}
      .n{background:${open.length ? '#2f6db5' : '#2e7d32'};border-radius:9px;padding:0 7px;font-size:11px}.sp{flex:1}
      .bd{max-height:${swMaxH};overflow:auto;padding:6px 8px}.it{border-bottom:1px solid #2a3a4c;padding:5px 0}
      .it b{color:#fff}.c{color:#9fb3c8}.bt{display:flex;gap:5px;margin-top:4px;flex-wrap:wrap;align-items:center}
      button{font:11px system-ui;border:0;border-radius:4px;padding:3px 7px;cursor:pointer;background:#2f4a66;color:#fff}
      button.r{background:#c0392b}button.g{background:#3b4a5a}button:disabled{opacity:.5;cursor:default}
      .on{color:#7f93a8;font-size:11px}.ok{color:#9ccc65;padding:4px 0}
      .ft{color:#7f93a8;font-size:10.5px;padding:6px 8px;border-top:1px solid #2a3a4c}
    </style><div class="w${swDockH ? ' dk' : ''}"><div class="hd" id="tg">📻 Sprechwünsche <span class="n">${open.length}</span>${relN ? `<span class="n" style="background:#c0392b">${relN} entlassbar</span>` : ''}<span class="sp"></span><span title="jetzt prüfen" id="rf">⟳</span>${swDockH ? '' : `<span>${swUi.open ? '▾' : '▸'}</span>`}</div>
    ${swUi.open || swDockH ? `<div class="bd">
      ${relN > 1 ? `<div class="bt" style="margin-bottom:6px"><button class="r" id="bulk">${swBulkArm ? `Sicher? Alle ${relN} entlassen` : `Alle ${relN} (Besitzer offline) entlassen`}</button></div>` : ''}
      ${open.length ? open.map(([vid, x]) => `<div class="it"><b>${e(x.u || '…')}</b> · ${e(x.cap || vid)} <span style="color:${col(x)};font-weight:${(now - x.t) / 60e3 >= 30 ? 700 : 400}">⏱ ${dur(x)}</span>
        ${x.mis ? `<div class="c">${e(x.mis)}</div>` : ''}
        <div class="bt">${x.rel ? `<button class="r" data-rel="${vid}">🏥 ${e(x.relTxt || 'Entlassen')}</button>` : `<span class="on">Besitzer online – muss selbst</span>`}
        <button data-v="${vid}">↗ Fahrzeug</button>${x.mid ? `<button class="g" data-m="${x.mid}">↗ Einsatz</button>` : ''}</div></div>`).join('') : `<div class="ok">${unchecked ? 'Prüfe ' + unchecked + ' Meldungen aus dem Funk …' : 'Keine offenen Verbands-Sprechwünsche.'}${oldN ? ` <span class="on">(${oldN} alte Funkmeldungen geprüft – Fahrzeuge längst weiter, im Funk blass markiert)</span>` : ''}</div>`}
      ${open.length && unchecked ? `<div class="on" style="padding-top:4px">noch ${unchecked} Meldungen aus dem Funk ungeprüft …</div>` : ''}
    </div><div class="ft">Älteste zuerst. Entlassen geht nur, wenn der Besitzer offline ist (Patient/Gefangener ohne Transport). Alte Funkmeldungen ohne Status 5 werden ausgeblendet.</div>` : ''}</div>`;
    const q = (sel) => [...swRoot.querySelectorAll(sel)];
    swRoot.getElementById('tg').onclick = (ev) => {
      if (ev.target && ev.target.id === 'rf') { Object.values(SWI).forEach((x) => { x.chk = 0; }); swOwners().catch(() => {}); return; }
      if (swDockH) return; // angedockt immer offen
      swUi.open = !swUi.open; lsSet('lssbot_swadmin_ui', swUi); renderSwAdmin();
    };
    const lb = (url) => { try { (UW.lightboxOpen || window.lightboxOpen)(url); } catch (err) { window.open(url, '_blank'); } };
    q('[data-v]').forEach((b) => { b.onclick = () => lb('/vehicles/' + b.dataset.v); });
    q('[data-m]').forEach((b) => { b.onclick = () => lb('/missions/' + b.dataset.m); });
    q('[data-rel]').forEach((b) => { b.onclick = async () => { swActing = true; b.disabled = true; b.textContent = '…'; try { await swRelease(+b.dataset.rel); } finally { swActing = false; } renderSwAdmin(); }; });
    const bulk = swRoot.getElementById('bulk');
    if (bulk) bulk.onclick = async () => {
      if (!swBulkArm) { swBulkArm = Date.now(); renderSwAdmin(); return; }
      swBulkArm = 0; bulk.disabled = true; swActing = true;
      const ids = open.filter(([, x]) => x.rel).map(([v]) => v); let n = 0;
      try { for (const v of ids) { bulk.textContent = `entlasse ${++n}/${ids.length} …`; await swRelease(v); await sleep(500); } } finally { swActing = false; }
      renderSwAdmin();
    };
  }
  function installHooks() {
    hookFn('radioMessage', (t) => {
      if (!t || (GD.userId && t.user_id && t.user_id !== GD.userId)) return;
      if (+t.fms_real === 5 || +t.fms === 5) qSpeech.set(t.id, { id: t.id, caption: t.caption, fms_real: 5 });
      if ((+t.fms_real === 1 || +t.fms_real === 2) && lastPass) lastPass.sent = 1; // Fahrzeug frei -> nächster Durchgang ohne lange Pause
    });
    hookFn('missionMarkerAdd', (t) => {
      if (!t || !t.id || (GD.userId && t.user_id !== GD.userId)) return;
      if (!notified.has(t.id)) {
        notified.add(t.id);
        const mt = GD.missionTypes[String(t.mtid)] || {};
        const cr = +mt.average_credits || 0;
        if (cr >= S.notifyMinCredits) notify('🚒 Großeinsatz', `${t.caption || 'Einsatz'} – Ø ${fmt(cr)} Credits`);
      }
      const rs = recentlySent.get(t.id);
      if (rs && Date.now() - rs.t < 45000) return; // Update stammt von unserer eigenen Alarmierung
      qMission.add(t.id);
    });
    hookFn('creditsUpdate', (n) => setBalance(n));
    hookFn('coinsUpdate', (n) => { liveCoins = +n; });
  }
  // Eigene Schleife nur für Sprechwünsche: wartet nie auf Alarmierungen
  async function speechLoop() {
    let lastSweep = 0;
    while (running) {
      try {
        if (S.transporte && qSpeech.size) {
          const list = [...qSpeech.values()]; qSpeech.clear();
          for (const v of list) await handleSpeech(v);
        }
        // Sicherheitsnetz: alle 20 s die Funkliste des Spiels nach offenen Sprechwünschen durchsuchen
        if (S.transporte && Date.now() - lastSweep > 8000) {
          lastSweep = Date.now();
          const own = new Set((lastApiVehicles || []).map((v) => v.id));
          // „Verstanden“-Meldungen (z. B. Einsatz hat sich ausgebreitet): Einsatz neu prüfen, Meldung quittieren
          document.querySelectorAll('#radio_messages_important .radio_message_close, #radio_messages .radio_message_close').forEach((btn) => {
            const li = btn.closest('li');
            const m = li && li.querySelector('a[href*="/missions/"]');
            const mid = m ? +((m.getAttribute('href').match(/missions\/(\d+)/) || [])[1]) : 0;
            if (mid && /ausgebreitet/i.test(li.textContent)) { qMission.add(mid); log('Einsatz ausgebreitet – wird neu geprüft: ' + li.textContent.replace(/\s+/g, ' ').replace(/.*Neue Bezeichnung:\s*/, '').trim(), 'info'); }
            try { btn.click(); } catch (e) { if (li) li.remove(); }
          });
          const fms = new Map((lastApiVehicles || []).map((v) => [v.id, v.fms_real]));
          // Funkliste im Spiel zeigt nicht alle Sprechwünsche – deshalb zusätzlich Status 5 aus den Fahrzeugdaten
          (lastApiVehicles || []).forEach((v) => { if (v.fms_real === 5 && !qSpeech.has(v.id) && !(speechDone.get(v.id) > Date.now() - 60000)) qSpeech.set(v.id, { id: v.id, caption: v.caption, fms_real: 5 }); });
          document.querySelectorAll('#radio_messages_important li, #radio_messages li').forEach((li) => {
            if (!/Sprechwunsch/.test(li.textContent) || /\[Verband\]/.test(li.textContent)) return; // fremde Verbandsfahrzeuge kann nur ihr Besitzer bedienen
            const a = li.querySelector('a[href*="/vehicles/"]'); if (!a) return;
            const id = +((a.getAttribute('href').match(/vehicles\/(\d+)/) || [])[1]); if (!id || (own.size && !own.has(id))) return;
            if (fms.has(id) && fms.get(id) !== 5 && Date.now() - apiFetchedAt < 30000) return; // längst erledigt (alte Meldung in der Liste)
            if (!qSpeech.has(id)) qSpeech.set(id, { id, caption: li.textContent.replace(/\s+/g, ' ').trim().replace(/^5\s*/, '').split(' Zum')[0], fms_real: 5 });
          });
        }
      } catch (e) { log('Fehler (Sprechwunsch): ' + e.message, 'err'); }
      await sleep(1000);
    }
  }
  let fastBusy = false;
  async function fastLoop() {
    while (running) {
      installHooks();
      if (!fastBusy && GD.userId && qMission.size) {
        fastBusy = true;
        try {
          if (S.altModus) qMission.clear(); // Alteinsatz-Modus: keine neuen Einsätze
          if (S.alarmieren && qMission.size) {
            const ids = new Set(qMission); qMission.clear();
            const missions = (await getJSON('/map/missions_json', true)).missions || [];
            if (Date.now() - apiFetchedAt > 45000 || !lastApiVehicles.length) { lastApiVehicles = await getJSON('/api/vehicles'); apiFetchedAt = Date.now(); } // veraltete Fahrzeugliste: sonst hält der Bot freie Fahrzeuge für belegt
            await exclusive(() => dispatchRound(lastApiVehicles, missions, ids));
          }
        } catch (e) { log('Fehler (Sofort-Reaktion): ' + e.message, 'err'); }
        fastBusy = false;
      }
      await sleep(1500);
    }
  }

  // ================================================================== Hauptschleife
  let lastMissions = [];
  let running = false, lastRewards = 0, lastShop = 0, lastData = 0, lastGen = 0, lastApiVehicles = [], shopPending = false;
  async function work() {
    if (Date.now() - lastData > 6 * 3600e3) { await refreshData(); rebuildTypeLimits(); lastData = Date.now(); }
    await sampleCredits();
    const apiVehicles = await getJSON('/api/vehicles');
    lastApiVehicles = apiVehicles; apiFetchedAt = Date.now();
    try { driveLearn(apiVehicles); dupCheck(apiVehicles); deadTrack(apiVehicles); } catch (e) {}
    if (S.transporte) await transports(apiVehicles);
    if (S.alarmieren || S.verbandFR) {
      const missions = (await getJSON('/map/missions_json', true)).missions || [];
      lastMissions = missions;
      try { await altTick(apiVehicles, missions); } catch (e) {}
      const altIds = S.altModus ? new Set(Object.keys(ALT).map(Number)) : undefined; // Alteinsatz-Modus: NUR diese Einsätze
      await exclusive(() => dispatchRound(apiVehicles, missions, altIds));
      try { await analyticsTick(apiVehicles, missions); } catch (e) {}
    }
    if (S.einsaetzeAnfordern && !S.testmodus && Date.now() - lastGen > 20e3) { await act('/mission-generate?_=' + Date.now()); lastGen = Date.now(); }
  }
  // Wartung (Käufe, Personal, Schulen, Realbau) läuft nebenher – die Alarmierung wartet nicht mehr darauf
  let maintGen = 0;

  // ================================================================== ELW 1 (SEG) zu Einsätzen mit vielen Patienten: übernimmt vor Ort die Krankenhaus-Zuweisung
  // (im Spiel je Fahrzeug „automatische Patiententransporte“ einschalten). Nur eigene, nicht freigegebene Einsätze – bei Freigaben gilt die Schlussfahrzeug-Regel.
  let lastSegElw = 0; const segElwSent = new Map();
  async function segElwTick(apiVehicles) {
    if (!S.segElwAb || Date.now() - lastSegElw < 60e3) return;
    lastSegElw = Date.now();
    const V = apiVehicles || []; const segs = V.filter((v) => v.vehicle_type === 59);
    if (!segs.length) return;
    const B = new Map((await getJSON('/api/buildings')).map((b) => [b.id, b]));
    const busy = new Set(V.filter((v) => v.vehicle_type === 59 && v.target_type === 'mission').map((v) => v.target_id));
    const cand = (lastMissions || []).filter((m) => m.user_id === GD.userId && (+m.patients_count || 0) >= +S.segElwAb && !isShared(m.id) && !busy.has(m.id) && !(segElwSent.get(m.id) > Date.now() - 15 * 60e3))
      .sort((a, b) => (+b.patients_count || 0) - (+a.patients_count || 0));
    for (const m of cand.slice(0, 3)) {
      const free = segs.filter((v) => [1, 2].includes(v.fms_real) && (v.assigned_personnel_count || 0) >= 1 && !(reserved.get(v.id) > Date.now()))
        .map((v) => { const b = B.get(v.building_id); return { v, km: b ? haversine(b.latitude, b.longitude, m.latitude, m.longitude) / 1000 : 999 }; })
        .filter((x) => x.km <= (+S.segElwKm || 15)).sort((a, b) => a.km - b.km);
      if (!free.length) continue;
      let page; try { page = parseMissionPage(await getText('/missions/' + m.id)); } catch (e) { continue; }
      const pv = (page.vehicles || []).find((x) => x.id === free[0].v.id); if (!pv) continue; // nicht in der Alarmliste (z. B. außerhalb Reichweite)
      segElwSent.set(m.id, Date.now());
      if (await alarm(m, page, [pv.id])) { reserved.set(pv.id, Date.now() + 180000); sentAt.set(pv.id, Date.now()); rep('alarme'); log(`${m.caption}: ${m.patients_count} Patienten – ELW 1 (SEG) ${free[0].v.caption} geschickt (${free[0].km.toFixed(1)} km), übernimmt die Krankenhaus-Zuweisung`, 'ok'); }
    }
  }

  // ================================================================== Ausbildung vor Ort (z. B. Dekon-P: 6 Leute mit Dekon-P-Ausbildung je Fahrzeug)
  // Fahrzeuge, deren Besatzung die geforderte Zahl Ausgebildeter nicht mitbringt, werden nicht geschickt – sonst muss der Verband nachalarmieren.
  const atSceneOk = new Map(); let lastAtScene = 0;
  const atSceneNeed = (type) => +(((GD.vehicleTypes[String(type)] || {}).staff || {}).trainingAtScene) || 0;
  const atSceneKeys = (type) => { const tr = ((GD.vehicleTypes[String(type)] || {}).staff || {}).training || {}; return Object.values(tr).flatMap((g) => Object.keys(g || {})); };
  const atSceneAllowed = (v) => !atSceneNeed(v.type) || atSceneOk.get(v.id) !== false;
  async function atSceneTick(apiVehicles) {
    if (Date.now() - lastAtScene < 15 * 60e3) return; lastAtScene = Date.now();
    const V = apiVehicles || []; const byId = new Map(V.map((v) => [v.id, v])); const bad = [];
    for (const v of V.filter((x) => atSceneNeed(x.vehicle_type) > 0)) {
      if (!running) return;
      const need = atSceneNeed(v.vehicle_type), keys = atSceneKeys(v.vehicle_type), bt = GD.vehicleTypes[String(v.vehicle_type)] || {};
      let crewV = (+bt.maxPersonnel || 0) > 0 ? v : (v.tractive_vehicle_id ? byId.get(v.tractive_vehicle_id) : null);
      let ok;
      if (!crewV) { // Anhänger ohne festes Zugfahrzeug: geht nur, wenn irgendein mögliches Zugfahrzeug so viele Leute fasst
        const tv = (bt.tractiveVehicles || []).map((t) => +((GD.vehicleTypes[String(t)] || {}).maxPersonnel) || 0);
        ok = tv.some((m) => m >= need) ? undefined : false;
      } else {
        const cap = crewV.max_personnel_override || +((GD.vehicleTypes[String(crewV.vehicle_type)] || {}).maxPersonnel) || 0;
        if (cap < need) ok = false;
        else {
          try {
            const d = P(await getText('/vehicles/' + crewV.id + '/zuweisung'));
            const cnt = [...d.querySelectorAll('tr[id^=personal_]')].filter((r) => r.children[3] && r.children[3].querySelector(`a[href="/vehicles/${crewV.id}"]`)).filter((r) => { let f = []; try { f = JSON.parse(r.getAttribute('data-filterable-by') || '[]'); } catch (e) {} return keys.some((k) => f.includes(k)); }).length;
            ok = cnt >= need;
          } catch (e) { ok = undefined; }
        }
      }
      if (ok === undefined) atSceneOk.delete(v.id); else atSceneOk.set(v.id, ok);
      if (ok === false) bad.push(v.caption);
    }
    if (bad.length) log(`Ausbildung vor Ort: ${bad.length} Fahrzeug(e) bringen zu wenig Ausgebildete mit und werden nicht geschickt (${bad.slice(0, 6).join(', ')}${bad.length > 6 ? ' …' : ''})`, 'warn');
  }
  async function maintLoop() {
    const gen = ++maintGen;
    while (running && gen === maintGen) {
      try {
        const apiVehicles = lastApiVehicles;
        if (GD.userId && apiVehicles && apiVehicles.length) {
          if (S.belohnungen && Date.now() - lastRewards > 3600e3) { await rewards(); lastRewards = Date.now(); }
          if ((S.fahrzeugkauf || S.engpassKauf || S.ausbau) && Date.now() - lastShop > 600e3) { lastShop = Date.now(); await shopping(apiVehicles); }
          await ensureHiring(false);
          await wakeStatus6(apiVehicles);
          await extReadyTick(apiVehicles);
          await coupleTrailers(apiVehicles);
          await watchTick(apiVehicles);
          await moveTick(apiVehicles);
          await doneWatchTick();
          await segElwTick(apiVehicles);
          await atSceneTick(apiVehicles);
          await balanceTick(apiVehicles);
          await ruleTick();
          await helpTick();
          if (Date.now() - anaVb.t > 600e3) await loadVerbandInfo();
          await assignStaff(apiVehicles);
          await trainStaff(apiVehicles);
          if (S.realbauAktiv) await realbauTick();
        }
      } catch (e) { log('Fehler (Wartung): ' + e.message, 'err'); }
      await sleep(10000);
    }
  }
  // ================================================================== Analyse: Erträge je Wache/Einsatzart, Standort-Lücken, Verband
  const ERTRAG = lsGet('lssbot_ertrag', { b: {}, mt: {}, d: {} }); // b: bid -> {tag: cr}, mt: mtid -> {c, cr, n}, d: tag -> cr
  const GAPS = lsGet('lssbot_gaps', []);   // [lat, lon, km bis zur Wache des ersten Fahrzeugs, Minuten bis zur ersten Alarmierung, t]
  const VBWEEK = lsGet('lssbot_vbweek', {}); let vbWeekDirty = false; // Tag -> { Fahrzeug: Anzahl } für den Wochenbericht
  const VBENG = lsGet('lssbot_vbeng', []); // [t, Fahrzeug, Credits] fehlende Fahrzeuge bei Verbandseinsätzen im Gebiet
  const MOVES = lsGet('lssbot_moves', []); // Umzüge
  const trackM = new Map(), firstSeen = new Map(), gapDone = new Set(), vbSeen = new Set(), ownSeen = new Map();
  const DONE = lsGet('lssbot_done', {}); let doneSaved = 0; // Tag -> { ok, cr, miss: [{t, c, cr, why}] }
  let anaB = null, anaBAt = 0, anaSaved = 0;
  const dayKey = (t) => new Date(t).toLocaleDateString('sv-SE');
  async function analyticsTick(apiVehicles, missions) {
    const now = Date.now();
    if (!anaB || now - anaBAt > 3600e3) { anaB = await getJSON('/api/buildings'); anaBAt = now; }
    const bById = new Map(anaB.map((b) => [b.id, b])), vById = new Map(apiVehicles.map((v) => [v.id, v]));
    const at = {}; apiVehicles.forEach((v) => { if (v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4)) (at[v.target_id] = at[v.target_id] || []).push(v); });
    const present = new Set(missions.map((m) => m.id));
    for (const m of missions) {
      const vs = at[m.id] || [];
      // Ertrag: welche eigenen Wachen waren dabei?
      if (vs.length) {
        const t = trackM.get(m.id) || { cr: +m.average_credits || 0, mt: m.mtid, c: m.caption, own: m.user_id === GD.userId, veh: {}, on: false, miss: 0 };
        vs.forEach((v) => { t.veh[v.id] = v.building_id; if (v.fms_real === 4) t.on = true; });
        t.cr = Math.max(t.cr, +m.average_credits || 0); t.miss = 0; trackM.set(m.id, t);
      }
      // Standort-Lücken: Zeit bis zur ersten Alarmierung und Entfernung der Wache
      if (m.user_id === GD.userId && !gapDone.has(m.id)) {
        if (!vs.length) { if (!firstSeen.has(m.id)) firstSeen.set(m.id, now); }
        else {
          gapDone.add(m.id);
          const fs = firstSeen.get(m.id);
          let km = Infinity; vs.forEach((v) => { const b = bById.get(v.building_id); if (b) km = Math.min(km, haversine(+m.latitude, +m.longitude, b.latitude, b.longitude) / 1000); });
          if (fs != null && km < 500) { GAPS.push([+(+m.latitude).toFixed(4), +(+m.longitude).toFixed(4), Math.round(km * 10) / 10, Math.round((now - fs) / 6000) / 10, Math.round(now / 60000)]); if (GAPS.length > 2000) GAPS.splice(0, GAPS.length - 2000); }
          firstSeen.delete(m.id);
        }
      }
      // Verband: was fehlt bei Verbandseinsätzen in unserem Gebiet?
      if (m.user_id !== GD.userId && !vbSeen.has(m.id) && inAllianceArea(m)) {
        let txt = m.missing_text || ''; try { const j = JSON.parse(txt); txt = j && j.vehicles != null ? j.vehicles : ''; } catch (e) { txt = txt.replace(/^[^:]*:/, ''); }
        const names = String(txt).split(',').map((x) => x.trim().replace(/^\d+\s*x?\s*/, '')).filter((x) => x && x.length < 60);
        if (names.length) { vbSeen.add(m.id); names.forEach((n) => VBENG.push([Math.round(now / 60000), n, +m.average_credits || 0])); const dk = dayKey(now); const o = (VBWEEK[dk] = VBWEEK[dk] || {}); names.forEach((n) => (o[n] = (o[n] || 0) + 1)); Object.keys(VBWEEK).sort().slice(0, -8).forEach((k) => delete VBWEEK[k]); vbWeekDirty = true; }
      }
    }
    // Eigene Einsätze, die ohne ein eigenes Fahrzeug vor Ort verschwunden sind = verpasst
    for (const m of missions) if (m.user_id === GD.userId) ownSeen.set(m.id, { c: m.caption, cr: +m.average_credits || 0, t: ownSeen.get(m.id)?.t || now, lat: m.latitude, lon: m.longitude });
    for (const [id, o] of ownSeen) {
      if (present.has(id)) { o.gone = 0; continue; }
      if (++o.gone < 2) continue;
      ownSeen.delete(id);
      const t = trackM.get(id);
      if (t && t.on) { REASON.delete(id); continue; } // wird unten als abgeschlossen gezählt
      if (now - o.t < 120e3) continue; // nur kurz gesehen
      const r = REASON.get(id);
      const dd = (DONE[dayKey(now)] = DONE[dayKey(now)] || { ok: 0, cr: 0, miss: [] });
      dd.miss.unshift({ t: now, c: o.c, cr: o.cr, why: r ? r.txt : (shared[id] ? 'freigegeben – der Verband hat ihn ohne uns erledigt' : 'ohne eigenes Fahrzeug beendet (z. B. vom Verband erledigt oder abgelaufen)') }); if (dd.miss.length > 200) dd.miss.length = 200;
      REASON.delete(id);
    }
    if (now - doneSaved > 120e3) { doneSaved = now; const keep = new Set([...Array(8)].map((_, i) => dayKey(now - i * 864e5))); Object.keys(DONE).forEach((d) => { if (!keep.has(d)) delete DONE[d]; }); lsSet('lssbot_done', DONE); try { renderDone(); } catch (e) {} }
    // Einsatz ist weg: Credits auf die beteiligten Wachen verteilen (nur wenn ein eigenes Fahrzeug vor Ort war)
    for (const [id, t] of trackM) {
      if (present.has(id)) continue;
      if (++t.miss < 2) continue; // zwei Runden weg = beendet
      trackM.delete(id);
      const bl = Object.values(t.veh); if (!t.on || !bl.length || !t.cr) continue;
      if (t.own) { const dd = (DONE[dayKey(now)] = DONE[dayKey(now)] || { ok: 0, cr: 0, miss: [] }); dd.ok++; dd.cr += t.cr; if (!dd.h) dd.h = new Array(24).fill(0); dd.h[new Date(now).getHours()]++; }
      const day = dayKey(now);
      bl.forEach((bid) => { const o = (ERTRAG.b[bid] = ERTRAG.b[bid] || {}); o[day] = Math.round((o[day] || 0) + t.cr / bl.length); });
      const mo = (ERTRAG.mt[t.mt] = ERTRAG.mt[t.mt] || { c: t.c, cr: 0, n: 0 }); mo.cr += t.cr; mo.n++; mo.c = t.c;
      ERTRAG.d[day] = (ERTRAG.d[day] || 0) + t.cr;
    }
    if (firstSeen.size > 3000) firstSeen.clear();
    if (gapDone.size > 5000) gapDone.clear();
    if (vbSeen.size > 5000) vbSeen.clear();
    if (now - anaSaved > 300e3) {
      anaSaved = now;
      const keep = new Set([...Array(15)].map((_, i) => dayKey(now - i * 864e5)));
      Object.values(ERTRAG.b).forEach((o) => Object.keys(o).forEach((d) => { if (!keep.has(d)) delete o[d]; }));
      Object.keys(ERTRAG.d).forEach((d) => { if (!keep.has(d)) delete ERTRAG.d[d]; });
      const cut = Math.round(now / 60000) - 24 * 60; while (VBENG.length && VBENG[0][0] < cut) VBENG.shift();
      lsSet('lssbot_ertrag', ERTRAG); lsSet('lssbot_gaps', GAPS); lsSet('lssbot_vbeng', VBENG.slice(-3000)); if (vbWeekDirty) { vbWeekDirty = false; lsSet('lssbot_vbweek', VBWEEK); }
    }
  }
  // Umzug: ungenutzte Fahrzeuge (kostenlos) an eine Wache am Engpass-Schwerpunkt verlegen
  let lastMove = 0;
  async function moveTick(apiVehicles, force) {
    if (!S.umziehen) return 0;
    if (!force && Date.now() - lastMove < (isNight() ? 2 : 6) * 3600e3) return 0;
    lastMove = Date.now();
    const all = await getJSON('/api/buildings');
    const targets = await allowedBuildings(all);
    const bById = new Map(all.map((b) => [b.id, b]));
    const towing = new Set(apiVehicles.filter((v) => (GD.vehicleTypes[String(v.vehicle_type)] || {}).isTrailer && v.tractive_vehicle_id).map((v) => v.tractive_vehicle_id));
    const idle = idleVehicles(apiVehicles).filter((v) => v.fms_real === 2 && !(GD.vehicleTypes[String(v.vehicle_type)] || {}).isTrailer && !training(v.vehicle_type).keys.length && !towing.has(v.id));
    if (!idle.length) return 0;
    const free = {}; const used = {};
    apiVehicles.forEach((v) => { const t = training(v.vehicle_type); if (t.max) used[v.building_id] = (used[v.building_id] || 0) + Math.max(v.assigned_personnel_count || 0, t.min || 1); });
    targets.forEach((b) => { free[b.id] = (+b.personal_count || 0) - (used[b.id] || 0); });
    const keys = Object.keys(ENG).filter((k) => ENG[k] >= Math.max(3, Math.ceil((+S.engpassSchwelle || 10) / 2)) && vehForKey(k).length).sort((a, b) => engValue(b) - engValue(a));
    const maxKm = (+S.kaufMaxKm || 25) * 1000, moved = new Set();
    let n = 0;
    for (const key of keys) {
      if (n >= (+S.umzugMax || 3) || !running && !force) break;
      const hot = engCenter(key); if (!hot) continue;
      const types = vehForKey(key).filter((t) => !isPseudo(t));
      const dHot = (b) => haversine(hot[0], hot[1], b.latitude, b.longitude);
      const cands = idle.filter((v) => types.includes(v.vehicle_type) && !moved.has(v.id) && bById.get(v.building_id) && dHot(bById.get(v.building_id)) > 10000)
        .sort((a, b) => dHot(bById.get(b.building_id)) - dHot(bById.get(a.building_id))); // die am weitesten entfernten zuerst
      let done = false;
      for (const v of cands.slice(0, 3)) {
        const need = Math.max(1, training(v.vehicle_type).min || 1);
        const possible = new Set((GD.vehicleTypes[String(v.vehicle_type)] || {}).possibleBuildings || []);
        const tg = targets.filter((b) => b.id !== v.building_id && (!possible.size || possible.has(b.building_type)) && dHot(b) <= maxKm && (free[b.id] ?? 0) >= need).sort((a, b) => dHot(a) - dHot(b)).slice(0, 4);
        for (const b of tg) {
          const d = P(await getText(`/vehicles/${v.id}/move_pagination?nameFilter=${encodeURIComponent(b.caption)}`));
          const tr = [...d.querySelectorAll('tbody tr')].find((x) => x.querySelector(`a[href$="/buildings/${b.id}"]`));
          const a = tr && tr.querySelector('a[href*="/move/do/"]'); if (!a) continue;
          const c = [...tr.children].map((td) => parseInt(td.textContent.replace(/\D/g, ''), 10));
          if (!(c[1] > c[2])) continue; // kein freier Stellplatz
          const src = bById.get(v.building_id);
          log(`Umzug: ${v.caption} von ${src ? src.caption : '?'} nach ${b.caption} – ${idleDays(v.id).toFixed(0)} Tage ungenutzt, dort fehlt ${keyLabel(key)} (${ENG[key]}×)${S.testmodus ? ' (Test)' : ''}`, 'buy');
          if (S.testmodus) { done = true; break; }
          if (await act(a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''))) {
            n++; moved.add(v.id); free[b.id] -= need; done = true; lastUse[v.id] = Date.now();
            MOVES.unshift({ t: Date.now(), v: v.caption, von: src ? src.caption : '?', nach: b.caption, grund: keyLabel(key) }); MOVES.length = Math.min(MOVES.length, 100); lsSet('lssbot_moves', MOVES);
            rep('umzuege');
          }
          break;
        }
        if (done) break;
      }
    }
    return n;
  }
  // Auswertung für den Reiter „Analyse“
  let anaVb = { t: 0, online: null, kurse: [] };
  async function loadVerbandInfo() {
    if (Date.now() - anaVb.t < 600e3) return;
    anaVb.t = Date.now();
    try { const j = await getJSON('/api/allianceinfo'); const u = j.users || []; u.forEach((x) => { if (x && x.id != null) VB_USERS[x.id] = x.name; }); anaVb.online = u.filter((x) => x.online).length; anaVb.members = u.length; anaVb.name = j.name; } catch (e) {}
    try {
      const d = P(await getText('/schoolings'));
      const h = [...d.querySelectorAll('h1,h2,h3,h4')].find((x) => /Offene Lehrgänge/.test(x.textContent));
      let tb = h && h.nextElementSibling; while (tb && tb.tagName !== 'TABLE' && !(tb.querySelector && tb.querySelector('table'))) tb = tb.nextElementSibling;
      if (tb && tb.tagName !== 'TABLE') tb = tb.querySelector('table');
      anaVb.kurse = tb ? [...tb.querySelectorAll('tbody tr')].map((tr) => { const c = [...tr.children].map((x) => x.textContent.replace(/\s+/g, ' ').trim()); return { name: c[0], rest: c.slice(1).join(' · ') }; }).slice(0, 12) : [];
    } catch (e) {}
  }
  function renderAnalyse() {
    if (!ui.ana) return;
    const esc = (x) => String(x == null ? '' : x).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
    const B = anaB || watchB || [];
    const bById = new Map(B.map((b) => [b.id, b]));
    const vc = {}; (lastApiVehicles || []).forEach((v) => { vc[v.building_id] = (vc[v.building_id] || 0) + 1; });
    const idleC = {}; try { idleVehicles(lastApiVehicles).forEach((v) => { idleC[v.building_id] = (idleC[v.building_id] || 0) + 1; }); } catch (e) {}
    const days = [...Array(7)].map((_, i) => dayKey(Date.now() - i * 864e5));
    const seenDays = days.filter((d) => ERTRAG.d[d]).length || 1;
    let h = '';
    // Verlauf
    h += `<div class="sh-head">Verdienst aus Einsätzen (letzte 7 Tage)</div><div class="day-sum">${days.slice().reverse().map((d) => `${d.slice(5)}: <b>${ERTRAG.d[d] ? fmt(ERTRAG.d[d] / 1000) + 'k' : '–'}</b>`).join(' · ')}</div>`;
    // Wachen
    const rows = Object.entries(ERTRAG.b).map(([bid, o]) => { const sum = days.reduce((a, d) => a + (o[d] || 0), 0); const b = bById.get(+bid); return { b, sum, perDay: sum / seenDays, n: vc[bid] || 0, idle: idleC[bid] || 0 }; }).filter((r) => r.b && r.n);
    const zero = B.filter((b) => GEN_TYPES.has(b.building_type) && vc[b.id] && !ERTRAG.b[b.id]).map((b) => ({ b, sum: 0, perDay: 0, n: vc[b.id], idle: idleC[b.id] || 0 }));
    const line = (r) => `<tr><td>${esc(r.b.caption)}</td><td>${fmt(r.perDay)}</td><td>${r.n ? fmt(r.perDay / r.n) : '–'}</td><td>${r.idle || ''}</td></tr>`;
    const tbl = (list) => `<table class="rep"><tbody><tr><td><b>Wache</b></td><td><b>Cr/Tag</b></td><td><b>je Fzg</b></td><td><b>ungenutzt</b></td></tr>${list.map(line).join('')}</tbody></table>`;
    if (rows.length) {
      rows.sort((a, b) => b.perDay - a.perDay);
      h += `<div class="sh-head">Stärkste Wachen</div>` + tbl(rows.slice(0, 8));
      const flop = rows.slice().sort((a, b) => a.perDay / a.n - b.perDay / b.n).slice(0, 8).concat(zero.slice(0, Math.max(0, 8 - rows.length)));
      h += `<div class="sh-head">Schwächste Wachen (je Fahrzeug)${zero.length ? ` · ${zero.length} Wachen noch ganz ohne Ertrag` : ''}</div>` + tbl(flop.slice(0, 8));
    } else h += '<div class="empty">Erträge werden gesammelt – nach ein paar Stunden steht hier, welche Wachen am meisten bringen.</div>';
    // Einsatzarten
    const mts = Object.values(ERTRAG.mt).sort((a, b) => b.cr - a.cr).slice(0, 8);
    if (mts.length) h += `<div class="sh-head">Einsatzarten mit dem meisten Verdienst</div><table class="rep"><tbody>${mts.map((m) => `<tr><td>${esc(m.c)}</td><td>${fmt(m.cr / 1000)}k · ${m.n}× · Ø ${fmt(m.cr / m.n)}</td></tr>`).join('')}</tbody></table>`;
    // Standort-Lücken (Raster ~3 km)
    const cells = {};
    GAPS.forEach((g) => { const k = Math.round(g[0] / 0.027) + ':' + Math.round(g[1] / 0.045); const c = (cells[k] = cells[k] || { n: 0, bad: 0, km: 0, w: 0, la: 0, lo: 0 }); c.n++; c.km += g[2]; c.w += g[3]; c.la += g[0]; c.lo += g[1]; if (g[2] > 6 || g[3] > 15) c.bad++; });
    const gaps = Object.values(cells).filter((c) => c.bad >= 3).sort((a, b) => b.bad - a.bad).slice(0, 6);
    if (gaps.length) {
      h += `<div class="sh-head">Standort-Lücken (Anfahrt über 6 km oder über 15 Min. gewartet)</div><div class="day-sum">` + gaps.map((c) => {
        const la = c.la / c.n, lo = c.lo / c.n;
        let nb = null, nd = Infinity; B.forEach((b) => { if (!GEN_TYPES.has(b.building_type)) return; const d = haversine(la, lo, b.latitude, b.longitude); if (d < nd) { nd = d; nb = b; } });
        // Vorschlag: welcher Engpass häuft sich hier?
        let bestK = null, bw = 0; Object.entries(ENGPTS).forEach(([k, L]) => { const w = L.filter((q) => haversine(la, lo, q[0], q[1]) < 4000).reduce((a, q) => a + (q[2] || 1), 0); if (w > bw) { bw = w; bestK = k; } });
        let sug = ''; if (bestK) { const vt = vehForKey(bestK)[0]; const bt = ((GD.vehicleTypes[String(vt)] || {}).possibleBuildings || [])[0]; const bc = (GD.buildingTypes[String(bt)] || {}).caption; sug = ` · fehlt dort oft: ${esc(keyLabel(bestK))}${bc ? ' → ' + esc(bc) : ''}`; }
        return `<b>${c.bad} von ${c.n}</b> Einsätzen nahe ${esc(nb ? nb.caption : '?')} (${(nd / 1000).toFixed(1)} km) · Ø ${(c.km / c.n).toFixed(1)} km Anfahrt, Ø ${(c.w / c.n).toFixed(0)} Min. gewartet${sug}`;
      }).join('<br>') + '</div>';
    } else h += `<div class="sh-head">Standort-Lücken</div><div class="empty">${GAPS.length < 50 ? 'Sammelt noch Daten (' + GAPS.length + ' Einsätze)' : 'Keine auffälligen Lücken'}.</div>`;
    // Umzüge
    if (MOVES.length) h += `<div class="sh-head">Umzüge</div><div class="day-sum">${MOVES.slice(0, 8).map((m) => `${new Date(m.t).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })} ${esc(m.v)}: ${esc(m.von)} → ${esc(m.nach)} (${esc(m.grund)})`).join('<br>')}</div>`;
    const hA = h; h = '';
    // Verband
    const vb = {}; VBENG.forEach(([, n, cr]) => { const o = (vb[n] = vb[n] || { n: 0, cr: 0 }); o.n++; o.cr += cr; });
    const vbt = Object.entries(vb).sort((a, b) => b[1].n - a[1].n).slice(0, 8);
    h += `<div class="sh-head">Verband${anaVb.name ? ' ' + esc(anaVb.name) : ''}${anaVb.online != null ? ` · ${anaVb.online} von ${anaVb.members} online` : ''}</div>`;
    h += `<div class="day-sum">Fehlt bei Verbandseinsätzen in unserem Gebiet (24 h): ${vbt.length ? vbt.map(([n, o]) => `${esc(n)} <b>${o.n}×</b>`).join(', ') : 'noch keine Daten'}</div>`;
    if (anaVb.kurse && anaVb.kurse.length) h += `<div class="day-sum">Offene Verbandslehrgänge:<br>${anaVb.kurse.map((k) => `${esc(k.name)} – ${esc(k.rest)}`).join('<br>')}</div>`;
    // Hilfe auf Anfragen
    if (REQS.length) h += `<div class="sh-head">Hilfe auf Anfragen (${REQS.length})</div><div class="sh-list">` + REQS.slice(0, 15).map((r) => { const hs = Object.entries(r.help || {}); return `<div class="sh-it"><span>${esc(r.c)} · ${new Date(r.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</span><em>gefragt: ${esc(r.need)} · ${hs.length ? 'geholfen: ' + hs.map(([u, l]) => `${esc(u)} (${l.length} Fzg)`).join(', ') : r.done ? esc(r.done) + ', niemand' : 'noch niemand'}</em></div>`; }).join('') + '</div>';
    // Verbandsregeln: ELW/FüKw anderer vor Ablauf an unseren Freigaben
    if (RULEV.length) {
      h += `<div class="sh-head">Verbandsregel: Schlussfahrzeug zu früh (${RULEV.length})</div><div class="sh-list">` + RULEV.slice(0, 15).map((x, i) => `<div class="sh-it"><span>${esc(x.user)}: ${esc(x.veh)} · ${esc(x.c)}</span><em>${new Date(x.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} – erlaubt ab ${esc(x.ab)}${x.msg ? ' · Hinweis geschrieben' : ''} <button class="btn ghost rv-copy" data-i="${i}" style="padding:1px 6px;font-size:11px">Nachricht kopieren</button></em></div>`).join('') + '</div>';
    }
    const hV = h; h = '';
    // Freischaltungen
    try { if (Date.now() - UNLOCK.t > 600e3) unlockAnalysis(); } catch (e) {}
    if (UNLOCK.list.length) {
      h += `<div class="sh-head">Neue Einsatzarten freischalten</div><div class="day-sum">` + UNLOCK.list.map((o) => o.fail.map(([k, v]) => `<b>${esc(PREQ[k].l)}</b>: ${UNLOCK.cnt[k]} → ${v}${UNLOCK.build[k] ? ` (${UNLOCK.build[k]} im Bau)` : ''}`).join(' + ') + ` → <b>${o.n}</b> Einsatzarten, Ø ${fmt(o.cr / o.n)} Cr`).join('<br>') + `</div>`;
    }
    if (!UNLOCK.list.length) h += '<div class="empty">Keine fehlenden Voraussetzungen gefunden (oder Daten werden noch geladen).</div>';
    const hU = h; h = '';
    // Offene Einsätze mit Filter
    const CAT = { alle: null, feuer: ['fire', 'factory_fire_brigade', 'airport'], rd: ['ambulance', 'seg_medical_service', 'seg'], polizei: ['police', 'riot_police', 'criminal_investigation', 'highway_police'], thw: ['thw', 'energy_supply', 'energy_supply_2'], verband: 'v' };
    const f = ui.anaFilter || 'alle';
    const inv = new Set((lastApiVehicles || []).filter((v) => v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4)).map((v) => v.target_id));
    let ml = (lastMissions || []).filter((m) => { const own = m.user_id === GD.userId; if (f === 'verband') return !own; if (!own) return false; if (!CAT[f]) return true; const cs = (GD.missionTypes[String(m.mtid)] || {}).mission_categories || []; return cs.some((x) => CAT[f].includes(x)); });
    const pot = ml.reduce((a, m) => a + (+m.average_credits || 0), 0);
    const mach = ml.filter((m) => inv.has(m.id) || MACH.get(m.id) === true).length;
    ml = ml.sort((a, b) => (+b.average_credits || 0) - (+a.average_credits || 0)).slice(0, 25);
    h += `<div class="sh-head">Offene Einsätze ${Object.keys(CAT).map((k) => `<a class="ana-f" data-f="${k}" style="margin-left:6px;${k === f ? 'color:#fff;font-weight:700' : ''}">${{ alle: 'alle', feuer: 'Feuer', rd: 'RD', polizei: 'Polizei', thw: 'THW', verband: 'Verband' }[k]}</a>`).join('')}</div>`;
    h += `<div class="day-sum">machbar/läuft <b>${mach}/${ml.length < 25 ? ml.length : '25+'}</b> · Potenzial <b>${fmt(pot / 1000)}k Cr</b></div><div class="sh-list">` + ml.map((m) => { const r = REASON.get(m.id); const st = inv.has(m.id) ? 'läuft' : MACH.get(m.id) === true ? 'machbar' : r ? r.txt : m.user_id === GD.userId ? 'offen' : 'Verband'; return `<a class="sh-it" data-mid="${m.id}"><span>${esc(m.caption)}</span><em>${fmt(+m.average_credits || 0)} Cr · ${esc(st)}</em></a>`; }).join('') + '</div>';
    const hE = h; h = '';
    // Freie Stellplätze
    h += `<div class="sh-head">Freie Stellplätze <a class="ana-slots" style="margin-left:6px">${SLOTS.t ? 'neu suchen' : 'suchen'}</a>${SLOTS.t ? ' · Stand ' + new Date(SLOTS.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : ''}</div>`;
    if (SLOTS.busy) h += '<div class="empty">Suche läuft …</div>';
    else if (SLOTS.list && SLOTS.list.length) h += `<div class="day-sum">${SLOTS.list.slice(0, 30).map((x) => `${esc(x.c)}: <b>${x.free}</b> frei (${x.n}/${x.max})`).join('<br>')}</div>`;
    else if (SLOTS.t) h += '<div class="empty">Keine freien Stellplätze gefunden.</div>';
    const hS = h;
    const put = (el2, html) => { if (el2) { const sc = el2.scrollTop; el2.innerHTML = html; el2.scrollTop = sc; } };
    put(ui.ana, hA); put(ui.anaV, hV || '<div class="empty">Noch keine Verbandsdaten.</div>'); put(ui.unl, hU); put(ui.einsList, hE); put(ui.slotsEl, hS);
    const roots = [ui.ana, ui.anaV, ui.unl, ui.einsList, ui.slotsEl].filter(Boolean);
    const all = (sel) => roots.flatMap((r) => [...r.querySelectorAll(sel)]);
    all('.ana-f').forEach((a) => { a.onclick = () => { ui.anaFilter = a.dataset.f; renderAnalyse(); }; });
    all('[data-mid]').forEach((a) => { a.onclick = () => { try { (UW.lightboxOpen || window.lightboxOpen)('/missions/' + a.dataset.mid); } catch (e) { window.open('/missions/' + a.dataset.mid, '_blank'); } }; });
    all('.ana-slots').forEach((sl) => { sl.onclick = () => { findSlots().catch(() => {}); }; });
    all('.rv-copy').forEach((b) => { b.onclick = () => { const x = RULEV[+b.dataset.i]; if (!x) return; const txt = `@${x.user} bei „${x.c}“ bitte ELW/FüKw erst ab ${x.ab} Uhr schicken – danke!`; try { navigator.clipboard.writeText(txt); b.textContent = 'kopiert ✓'; } catch (e) { prompt('Nachricht kopieren:', txt); } }; });
  }
  // Freischaltungen: welche Voraussetzungen fehlen für gut bezahlte Einsatzarten?
  const PREQ = { // Schlüssel aus einsaetze.json → wie zählen, Beschriftung
    fire_stations: { bt: [0, 18], l: 'Feuerwachen' }, police_stations: { bt: [6, 19], l: 'Polizeiwachen' }, rescue_stations: { bt: [2, 20], l: 'Rettungswachen' },
    thw: { bt: [9], l: 'THW-Ortsverbände' }, bereitschaftspolizei: { bt: [11], l: 'Bereitschaftspolizei-Wachen' }, police_helicopter_stations: { bt: [13], l: 'Polizeihubschrauber-Stationen' },
    seg: { bt: [12], l: 'SEG-Wachen' }, mountain_rescue: { bt: [25], l: 'Bergrettungswachen' }, coastal_rescue_count: { bt: [26], l: 'Seenotrettungswachen' }, water_rescue_heliport_count: { bt: [28], l: 'SAR-Hubschrauberstationen' },
    thw_zugtrupp_count: { ex: /zugtrupp/i, l: 'THW Zugtrupp' }, thw_bergung_count: { ex: /bergungsgruppe/i, l: 'THW Bergungsgruppe' }, thw_fg_raeumen_count: { ex: /räumen/i, l: 'THW Fachgruppe Räumen' },
    thw_gkw_count: { vt: [39], l: 'GKW (Fahrzeuge)' }, police_service_group_leader: { ex: /dienstgruppenleitung/i, l: 'Dienstgruppenleitung' }, drone: { ex: /drohne/i, l: 'Drohneneinheit' },
    care_service: { ex: /betreuung/i, l: 'Betreuungsdienst' }, heavy_rescue: { ex: /schwere bergung/i, l: 'THW Schwere Bergung' }, rescue_dog_units: { ex: /rettungshunde/i, bt: [21], l: 'Rettungshundestaffel' },
    ventilation: { ex: /lüfter/i, l: 'Großlüfter (Feuerwache)' }, fire_care_service: { ex: /verpflegung/i, l: 'Verpflegungsdienst' }, werkfeuerwehr: { ex: /werkfeuerwehr/i, l: 'Werkfeuerwehr' },
    wasserrettung: { ex: /wasserrettung/i, bt: [15], l: 'Wasserrettung' }, police_speaker: { ex: /lautsprecher/i, l: 'Lautsprecher' }, energy_supply: { ex: /netzersatz/i, l: 'Netzersatzanlage' },
    water_cannon: { ex: /wasserwerfer/i, l: 'Wasserwerfer' }, police_motorcycle: { ex: /motorrad/i, l: 'Polizeimotorräder' }, police_horse: { ex: /reiter/i, bt: [24], l: 'Reiterstaffel' },
    detention_unit_count: { ex: /gewahrsam/i, l: 'Großgewahrsam' }, wildfire: { ex: /wald/i, l: 'Wald- und Vegetationsbrand (Feuerwache)' }, water_damage_pump_count: { ex: /wasserschaden/i, l: 'THW Wasserschaden/Pumpen' },
    highway_police: { ex: /autobahn/i, bt: [29], l: 'Autobahnpolizei' }, railway_fire: { ex: /bahn/i, l: 'Bahnrettung' }, guard_dog_count: { ex: /diensthund/i, l: 'Diensthundestaffel' },
    criminal_investigation_count: { ex: /kriminal/i, l: 'Kriminalpolizei' }, animal_rescue: { ex: /tier/i, l: 'Tierrettung' }, mountain_height_rescue: { ex: /höhenrettung/i, l: 'Höhenrettung' },
    mek: { ex: /\bmek\b/i, l: 'MEK' }, sek: { ex: /\bsek\b/i, l: 'SEK' }, thw_bridge_construction: { ex: /brückenbau/i, l: 'THW Brückenbau' },
  };
  let UNLOCK = { t: 0, list: [] };
  function unlockAnalysis() {
    const B = anaB || watchB || []; const V = lastApiVehicles || []; if (!B.length) return UNLOCK;
    const cnt = {}, build = {};
    for (const [k, d] of Object.entries(PREQ)) {
      let n = 0, nb = 0;
      if (d.bt) n += B.filter((b) => d.bt.includes(b.building_type)).length;
      if (d.name) n += B.filter((b) => d.name.test(b.caption || '')).length;
      if (d.vt) n += V.filter((v) => d.vt.includes(v.vehicle_type)).length;
      if (d.ex) B.forEach((b) => (b.extensions || []).forEach((e) => { if (d.ex.test(e.caption || '')) { if (e.available) n++; else nb++; } }));
      cnt[k] = n; build[k] = nb;
    }
    const own = new Set(B.map((b) => b.building_type)); const agg = {};
    for (const m of Object.values(GD.missionTypes || {})) {
      const pre = m.prerequisites || {}; if (pre.main_building != null && !own.has(+pre.main_building)) continue;
      const fail = []; let unk = false;
      for (const [k, v] of Object.entries(pre)) { if (k === 'main_building' || k.startsWith('max_')) continue; if (!(k in PREQ)) { unk = true; break; } if (cnt[k] < +v) fail.push([k, +v]); }
      if (unk || !fail.length || fail.length > 2) continue;
      const key = fail.map(([k, v]) => k + ':' + v).sort().join('+');
      const o = (agg[key] = agg[key] || { fail, n: 0, cr: 0 }); o.n++; o.cr += +m.average_credits || 0;
    }
    UNLOCK = { t: Date.now(), cnt, build, list: Object.values(agg).sort((a, b) => b.cr - a.cr).slice(0, 12) };
    return UNLOCK;
  }
  // Freie Stellplätze über die Umzugs-Liste des Spiels (je Wachentyp ein Fahrzeug als Vorlage)
  const SLOTS = { t: 0, list: [], busy: false };
  async function findSlots() {
    if (SLOTS.busy) return; SLOTS.busy = true; renderAnalyse();
    try {
      const all = anaB || (await getJSON('/api/buildings')); const bt = new Map(all.map((b) => [b.id, b.building_type]));
      const probe = {}; (lastApiVehicles || []).forEach((v) => { const t = bt.get(v.building_id); if (t != null && !probe[t] && !(GD.vehicleTypes[String(v.vehicle_type)] || {}).isTrailer) probe[t] = v; });
      const out = new Map();
      for (const v of Object.values(probe)) {
        for (let page = 1; page <= 12; page++) {
          const d = P(await getText(`/vehicles/${v.id}/move_pagination?page=${page}`));
          const rows = [...d.querySelectorAll('tbody tr')]; if (!rows.length) break;
          rows.forEach((tr) => { const a = tr.querySelector('a[href*="/buildings/"]'); if (!a) return; const id = +a.getAttribute('href').split('/').pop(); const c = [...tr.children].map((td) => parseInt(td.textContent.replace(/\D/g, ''), 10)); if (c[1] > c[2]) out.set(id, { c: a.textContent.trim(), free: c[1] - c[2], n: c[2], max: c[1] }); });
          if (!d.querySelector(`.pagination a[href*="page=${page + 1}"], .pagination [data-page="${page + 1}"]`) && rows.length < 20) break;
        }
        out.delete(v.building_id);
      }
      SLOTS.list = [...out.values()].sort((a, b) => b.free - a.free); SLOTS.t = Date.now();
    } finally { SLOTS.busy = false; renderAnalyse(); }
  }
  // Hilfe auf Anfragen: wer schickt nach einer Chat-Bitte etwas hin?
  const REQS = lsGet('lssbot_reqs', []);
  function trackReq(m, need) { REQS.unshift({ t: Date.now(), mid: m.id, c: String(m.caption || '').slice(0, 60), need, seen: {}, help: {}, done: '' }); if (REQS.length > 60) REQS.length = 60; lsSet('lssbot_reqs', REQS); }
  let lastHelp = 0;
  async function helpTick() {
    if (Date.now() - lastHelp < 180e3) return; lastHelp = Date.now();
    const open = REQS.filter((r) => !r.done && Date.now() - r.t < 6 * 3600e3).slice(0, 8);
    for (const r of open) {
      const html = await getText('/missions/' + r.mid);
      const d = P(html);
      if (!d.getElementById('mission_vehicle_at_mission') && !d.getElementById('mission_vehicle_driving') && !/missionH1|mission_general_info/.test(html)) { r.done = 'Einsatz beendet'; continue; }
      const fresh = {};
      for (const tid of ['mission_vehicle_driving', 'mission_vehicle_at_mission']) {
        const tb = d.getElementById(tid); if (!tb) continue;
        tb.querySelectorAll('tbody tr').forEach((tr) => {
          const p = tr.querySelector('a[href^="/profile/"]'); const vtEl = tr.querySelector('[vehicle_type_id]'); const a = tr.querySelector('a[href*="/vehicles/"]');
          if (!p || !a) return; const user = p.textContent.trim(); if (!user || user === GD.userName) return;
          const vid = (a.getAttribute('href').match(/vehicles\/(\d+)/) || [])[1]; if (!vid || r.seen[vid]) return;
          r.seen[vid] = 1; const nm = vtEl ? tname(+vtEl.getAttribute('vehicle_type_id')) : a.textContent.trim();
          (fresh[user] = fresh[user] || []).push(nm); (r.help[user] = r.help[user] || []).push(nm);
        });
      }
      // beim ersten Blick zählen nur Fahrzeuge, die nach der Anfrage kamen – vorhandene merken wir uns nur
      if (!r.init) { r.init = 1; Object.keys(fresh).forEach((u) => { r.help[u] = r.help[u].filter((x) => !fresh[u].includes(x)); if (!r.help[u].length) delete r.help[u]; }); continue; }
      for (const [user, list] of Object.entries(fresh)) {
        const cnt = {}; list.forEach((x) => { cnt[x] = (cnt[x] || 0) + 1; });
        const txt = Object.entries(cnt).map(([k, n]) => `${n}× ${k}`).join(', ');
        log(`Hilfe: ${user} schickt ${txt} zu „${r.c}“ (angefragt: ${r.need})`, 'fr');
        if (S.pushHilfe !== false) push(`🤝 Hilfe von ${user}`, `${user} schickt ${txt} zu „${r.c}“ (angefragt: ${r.need})`);
        if (S.hilfeDanke && chatOk()) await postReply({ id: r.mid, caption: r.c }, pickText([`Danke @${user}!`, `Super, danke @${user} 👍`, `Danke dir @${user} für die Hilfe!`, `@${user} top, danke!`, `Vielen Dank @${user}!`]), false);
      }
    }
    lsSet('lssbot_reqs', REQS);
  }
  // Verbandsregel-Wächter: ELW/FüKw anderer Spieler vor der angekündigten Endzeit erkennen –
  // an eigenen Freigaben und (gedrosselt) an Verbandseinsätzen anderer
  const VB_USERS = {};
  const RULEV = lsGet('lssbot_rulev', []); const ruleSeen = new Set(RULEV.map((x) => x.mid + '|' + x.user + '|' + x.veh));
  const ruleChecked = new Map(); // Einsatz -> zuletzt geprüft
  let lastRule = 0;
  // Endzeit aus den Rückmeldungen des Einsatz-Besitzers: „ELW ab 14:30“, „Ende 23:28“, „bis 18:00“, „frei ab …“
  function endFromReplies(d, owner, base) {
    const lis = [...d.querySelectorAll('#mission_replies li')];
    let best = null;
    for (const li of lis) {
      const a = li.querySelector('a[href^="/profile/"]'); const by = a ? a.textContent.trim() : '';
      if (owner && by && by !== owner) continue;
      const tx = li.textContent.replace(/\s+/g, ' ');
      const posted = (tx.match(/^\s*\[(\d{1,2}):(\d{2})\]/) || []);
      const body = tx.replace(/^\s*\[\d{1,2}:\d{2}\]\s*[^:]*:/, '');
      const DT = '(\\d{1,2})[:.](\\d{2})(?:\\s*Uhr)?(?:\\s*\\(?\\s*(\\d{1,2})\\.(\\d{1,2})\\.?)?';
      const mm = body.match(new RegExp('(?:ELW|FüKw|Einsatzleitung|Schluss\\w*|Ende|Emde|bis|frei)\\D{0,40}?' + DT, 'i')) || body.match(new RegExp('\\bab:?\\s*' + DT, 'i')); // „ELW ab 14:30“, „Die Einsatzleitung darf kommen, ab: 01:09“, „ab 00:01 (06.12.)“
      if (!mm) continue;
      const at = Date.parse(li.getAttribute('data-message-time') || '') || 0; // genauer Zeitpunkt der Rückmeldung (mit Datum)
      const pt = at || (posted.length ? (+posted[1]) * 60 + (+posted[2]) : -1);
      if (!best || pt > best.pt) best = { h: +mm[1], m: +mm[2], dd: mm[3] ? +mm[3] : 0, mo: mm[4] ? +mm[4] : 0, pt, at, by };
    }
    if (!best || best.h > 23 || best.m > 59) return null;
    let t;
    if (best.dd && best.mo) { const d0 = new Date(); d0.setMonth(best.mo - 1, best.dd); d0.setHours(best.h, best.m, 0, 0); t = d0.getTime(); if (t - Date.now() > 180 * 864e5) t = new Date(d0.setFullYear(d0.getFullYear() - 1)).getTime(); }
    else if (best.at || base) { base = best.at || base; const d0 = new Date(base); d0.setHours(best.h, best.m, 0, 0); t = d0.getTime(); if (t < base - 30 * 60e3) t += 864e5; } // erste solche Uhrzeit nach der Rückmeldung (bzw. Einsatzbeginn)
    else { const d0 = new Date(); d0.setHours(best.h, best.m, 0, 0); t = d0.getTime(); if (t - Date.now() > 12 * 3600e3) t -= 864e5; if (Date.now() - t > 12 * 3600e3) t += 864e5; }
    return { t, by: best.by };
  }
  // ---------- Alteinsätze: freigegebene Verbandseinsätze, deren Endzeit vorbei ist (eigene + mit eigener Beteiligung) ----------
  const ALT = lsGet('lssbot_alt', {}); // Einsatz -> { c, own, e (Endzeit), t (erkannt) }
  const altEnd = new Map(); // Einsatz -> { at, end } (Endzeit aus der Rückmeldung, zwischengespeichert)
  let lastAlt = 0, altHad = Object.keys(ALT).length > 0;
  function altSave() { lsSet('lssbot_alt', ALT); try { renderAlt(); } catch (e) {} }
  async function altTick(apiVehicles, missions) {
    const now = Date.now();
    let ch = false;
    if (missions.length) { // erledigte (verschwundene) Einsätze aus der Liste nehmen
      const alive = new Set(missions.map((m) => m.id));
      for (const id of Object.keys(ALT)) if (!alive.has(+id)) { const x = ALT[id]; delete ALT[id]; ch = true; altEnd.delete(+id); log(`Alteinsatz erledigt: ${x.c} – noch ${Object.keys(ALT).length} offen`, 'ok'); }
    }
    if (ch && !Object.keys(ALT).length && altHad) {
      altHad = false;
      if (S.altModus) { log('Alle Alteinsätze erledigt – Alteinsatz-Modus kann aus', 'ok'); if (tgOn()) tgSend('✅ Alle Alteinsätze erledigt – du kannst den Alteinsatz-Modus ausschalten.'); }
    }
    const minMs = (+S.altMinStd || 0) * 3600e3; // Mindestzeit geändert? zu junge wieder aus der Liste
    for (const id of Object.keys(ALT)) if (now < ALT[id].e + minMs) { delete ALT[id]; ch = true; }
    if (ch) altSave();
    if (now - lastAlt < (S.altModus ? 90e3 : 180e3)) return; lastAlt = now;
    const mine = new Set(); apiVehicles.forEach((v) => { if (v.target_type === 'mission' && v.target_id) mine.add(v.target_id); });
    const cand = missions.filter((m) => m.alliance_id && m.user_id && !ALT[m.id] && !m.sw && (m.user_id === GD.userId || mine.has(m.id) || m.participating)).sort((a, b) => (+a.created_at || 0) - (+b.created_at || 0)); // älteste zuerst
    let loads = 0, add = 0;
    for (const m of cand) {
      if (!running) break;
      let end = null;
      if (m.user_id === GD.userId && shared[m.id] > 1) end = shared[m.id];
      else {
        const c = altEnd.get(m.id);
        if (c && (c.end || now - c.at < 15 * 60e3)) end = c.end;
        else {
          if (loads >= 40) continue; loads++;
          try {
            const d = P(await getText('/missions/' + m.id));
            const owner = m.user_id === GD.userId ? (GD.userName || '') : (VB_USERS[m.user_id] || '');
            const e = endFromReplies(d, owner, (+m.created_at || 0) * 1000 || 0) || endFromReplies(d, '', (+m.created_at || 0) * 1000 || 0); end = e ? e.t : null; // Freigabe-Text kann auch von einem anderen (z. B. Admin) stammen
          } catch (e) { continue; }
          altEnd.set(m.id, { at: now, end });
        }
      }
      if (end && now >= end + (+S.altMinStd || 0) * 3600e3) { ALT[m.id] = { c: String(m.caption || 'Einsatz').trim().slice(0, 60), own: m.user_id === GD.userId, e: end, t: now }; add++; }
    }
    if (add) { altHad = true; altSave(); log(`Alteinsätze: ${add} neu erkannt – ${Object.keys(ALT).length} in der Liste`, 'info'); }
  }
  function renderAlt() {
    if (!ui.altBox) return;
    const ids = Object.keys(ALT), esc = (x) => String(x == null ? '' : x).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
    ui.altBox.querySelector('.alt-n').textContent = ids.length;
    const mb = ui.altBox.querySelector('.alt-mode'); mb.textContent = S.altModus ? '🕰 Modus AN' : 'Modus aus'; mb.classList.toggle('on', !!S.altModus);
    const tm = (t) => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    ui.altBox.querySelector('.alt-l').innerHTML = ids.length
      ? ids.sort((a, b) => ALT[a].e - ALT[b].e).map((id) => `<div class="hint" style="padding:2px 0"><a href="/missions/${id}" class="lightbox-open" target="_blank">${esc(ALT[id].c)}</a> · Endzeit ${tm(ALT[id].e)} (vor ${Math.round((Date.now() - ALT[id].e) / 36e5)} Std.)${ALT[id].own ? ' · eigener' : ''}</div>`).join('')
      : '<div class="hint">Keine Alteinsätze (Prüfung alle 3 Min., im Modus alle 1,5 Min.)</div>';
  }
  function ruleSave() { if (RULEV.length > 150) RULEV.length = 150; lsSet('lssbot_rulev', RULEV); try { renderWache(); } catch (e) {} }
  async function ruleTick() {
    if (S.regelWaechter === false || Date.now() - lastRule < 120e3) return; lastRule = Date.now();
    const now = Date.now();
    const alive = new Set((lastMissions || []).map((m) => m.id));
    // beendete Einsätze abhaken
    let ch = false; RULEV.forEach((x) => { if ((!x.st || x.st === 'offen') && !alive.has(x.mid) && now - x.t > 60e3) { x.st = 'beendet'; x.at = now; ch = true; } });
    // Kandidaten: eigene Freigaben mit Endzeit + Verbandseinsätze anderer (gedrosselt, älteste Prüfung zuerst)
    const own = Object.entries(shared).filter(([id, u]) => u > now && sharedCap[id]).map(([id]) => ({ id: +id, own: true }));
    const oth = S.regelVerband === false ? [] : (lastMissions || []).filter((m) => m.user_id !== GD.userId && !(m.alliance_id && !m.user_id) && !m.sw && !(ruleChecked.get(m.id) > now - 8 * 60e3)).map((m) => ({ id: m.id, own: false, m }));
    oth.sort((a, b) => (ruleChecked.get(a.id) || 0) - (ruleChecked.get(b.id) || 0));
    const list = own.slice(0, 6).concat(oth.slice(0, 10));
    for (const it of list) {
      if (!running) break;
      ruleChecked.set(it.id, now);
      const d = P(await getText('/missions/' + it.id));
      let end = null, owner = '';
      if (it.own) { end = shared[it.id]; owner = GD.userName; }
      else { owner = VB_USERS[it.m.user_id] || ''; const e = endFromReplies(d, owner); if (e) { end = e.t; owner = owner || e.by; } }
      if (!end || now >= end) continue;
      const cap = (it.own ? (sharedCap[it.id] || {}).c : it.m && it.m.caption) || (d.querySelector('#missionH1') || {}).textContent || 'Einsatz';
      for (const tid of ['mission_vehicle_driving', 'mission_vehicle_at_mission']) {
        const tb = d.getElementById(tid); if (!tb) continue;
        tb.querySelectorAll('tbody tr').forEach((tr) => {
          const p = tr.querySelector('a[href^="/profile/"]'); const vtEl = tr.querySelector('[vehicle_type_id]'); const a = tr.querySelector('a[href^="/vehicles/"]');
          if (!p || !vtEl) return; const user = p.textContent.trim(); if (!user || user === GD.userName || user === owner) return;
          if (![3, 34, 78, 128, 129, 51].includes(+vtEl.getAttribute('vehicle_type_id'))) return; // bei anderen nur ELW/FüKw (Polizei) melden – THW-Führung halten wir nur selbst zurück
          const veh = a ? a.textContent.trim() : tname(+vtEl.getAttribute('vehicle_type_id'));
          const k = it.id + '|' + user + '|' + veh; if (ruleSeen.has(k)) return; ruleSeen.add(k);
          const ab = new Date(end).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
          RULEV.unshift({ t: now, mid: it.id, c: String(cap).trim().slice(0, 60), user, veh, ab, end, own: it.own, owner, st: 'offen' }); ch = true;
          log(`Verbandsregel: ${user} schickt ${veh} vor ${ab} Uhr zu „${String(cap).trim()}“${it.own ? '' : ' (Einsatz von ' + (owner || '?') + ')'} – Knopf „Hinweis“ im Fenster „Zu früh“`, 'warn');
        });
      }
    }
    // Endzeit inzwischen vorbei: offen → erledigt (nichts mehr zu tun)
    RULEV.forEach((x) => { if ((!x.st || x.st === 'offen') && x.end && now >= x.end) { x.st = 'zeit'; x.at = now; ch = true; } });
    if (ch) ruleSave();
  }
  const HINWEIS_TXT = (x) => pickText([
    `@${x.user} kleiner Hinweis: ${x.veh.replace(/\s*-\s*\d+.*$/, '')} bitte erst ab ${x.ab} Uhr, danke!`,
    `@${x.user} danke fürs Mithelfen! Das Schlussfahrzeug bitte erst ab ${x.ab} Uhr schicken.`,
    `@${x.user} Freigabe läuft noch bis ${x.ab} Uhr – ELW/FüKw bitte erst danach 🙂`,
    `@${x.user} hier darf ELW/FüKw erst ab ${x.ab} Uhr kommen – trotzdem danke für die Hilfe!`,
  ]);
  async function ruleHinweis(i) {
    const x = RULEV[i]; if (!x || x.st === 'hinweis') return false;
    const ok = await postReply({ id: x.mid, caption: x.c }, HINWEIS_TXT(x), !!S.hinweisChat, 'Regelhinweis');
    if (ok) { x.st = 'hinweis'; x.at = Date.now(); ruleSave(); log(`Hinweis an ${x.user} geschrieben (${x.c})`, 'fr'); }
    return ok;
  }
  // ---------- Fenster „Zu früh“ (unten links) ----------
  let wacheRoot = null; const wacheUi = lsGet('lssbot_wache_ui', { open: true });
  function renderWache() {
    if (S.wacheWidget === false) { if (wacheRoot) wacheRoot.host.style.display = 'none'; return; }
    if (!wacheRoot) {
      const host = document.createElement('div'); host.id = 'lssbot-wache'; host.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:99998;';
      document.body.appendChild(host); wacheRoot = host.attachShadow({ mode: 'open' });
    }
    wacheRoot.host.style.display = '';
    const e = (v) => String(v == null ? '' : v).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
    const now = Date.now();
    const open = RULEV.map((x, i) => [x, i]).filter(([x]) => (!x.st || x.st === 'offen') && now - x.t < 6 * 3600e3);
    const done = RULEV.map((x, i) => [x, i]).filter(([x]) => x.st && x.st !== 'offen' && now - (x.at || x.t) < 3 * 3600e3).slice(0, 12);
    const tm = (t) => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const stTxt = (x) => x.st === 'hinweis' ? `📝 Hinweis ${tm(x.at)}` : x.st === 'ignoriert' ? '✓ ignoriert' : x.st === 'zeit' ? `⏰ Endzeit ${e(x.ab)} erreicht` : x.st === 'beendet' ? `🏁 Einsatz beendet` : '';
    wacheRoot.innerHTML = `<style>
      .w{width:340px;font:12px/1.35 system-ui,sans-serif;color:#e8eef5;background:#16202b;border:1px solid #c0392b;border-radius:8px;box-shadow:0 4px 18px #0008;overflow:hidden}
      .hd{display:flex;align-items:center;gap:6px;padding:6px 8px;background:#1d2a38;cursor:pointer;font-weight:600}
      .hd .n{background:${open.length ? '#c0392b' : '#2e7d32'};border-radius:9px;padding:0 7px;font-size:11px}
      .hd .sp{flex:1}.bd{max-height:42vh;overflow:auto;padding:6px 8px}
      .ok{color:#9ccc65;padding:4px 0}.it{border-bottom:1px solid #2a3a4c;padding:5px 0}
      .it b{color:#fff}.c{color:#9fb3c8}.bt{display:flex;gap:5px;margin-top:4px;flex-wrap:wrap}
      button{font:11px system-ui;border:0;border-radius:4px;padding:3px 7px;cursor:pointer;background:#2f4a66;color:#fff}
      button.r{background:#c0392b}button.g{background:#3b4a5a}h4{margin:8px 0 3px;font-size:12px;color:#cfd8e3}
      .ft{color:#7f93a8;font-size:10.5px;padding:6px 8px;border-top:1px solid #2a3a4c}label{cursor:pointer}
    </style><div class="w"><div class="hd" id="tg">⏱️ Zu früh <span class="n">${open.length}</span><span class="sp"></span><span title="jetzt prüfen" id="rf">⟳</span><span>${wacheUi.open ? '▾' : '▸'}</span></div>
    ${wacheUi.open ? `<div class="bd">
      ${open.length ? open.map(([x, i]) => `<div class="it"><b>${e(x.user)}</b> · ${e(x.veh)}<div class="c">${x.own ? '' : '[Verband] '}${e(x.c)} – erlaubt ab ${e(x.ab)}</div>
        <div class="bt"><button class="r" data-h="${i}">📝 Hinweis</button><button data-o="${x.mid}">↗ öffnen</button><button class="g" data-x="${i}">✓ ignorieren</button></div></div>`).join('') : '<div class="ok">Gerade schickt niemand Führung zu früh. 👍</div>'}
      ${done.length ? `<h4>Nachgeprüft (3 h)</h4>` + done.map(([x]) => `<div class="it"><b>${e(x.user)}</b> · ${stTxt(x)}<div class="c">${x.own ? '' : '[Verband] '}${e(x.c)}</div></div>`).join('') : ''}
    </div><div class="ft">Prüft eigene Freigaben und Verbandseinsätze vor ihrer Endzeit (gedrosselt, alle 2 Min.). „Hinweis“ schreibt 1 Rückmeldung in den Einsatz</div>` : ''}</div>`;
    const q = (s2) => [...wacheRoot.querySelectorAll(s2)];
    wacheRoot.getElementById('tg').onclick = (ev) => { if (ev.target && ev.target.id === 'rf') { lastRule = 0; ruleTick().catch(() => {}); return; } wacheUi.open = !wacheUi.open; lsSet('lssbot_wache_ui', wacheUi); renderWache(); };
    q('[data-h]').forEach((b) => { b.onclick = async () => { b.disabled = true; b.textContent = '…'; const ok = await ruleHinweis(+b.dataset.h).catch(() => false); if (!ok) { b.disabled = false; b.textContent = '📝 Hinweis'; } }; });
    q('[data-x]').forEach((b) => { b.onclick = () => { const x = RULEV[+b.dataset.x]; if (x) { x.st = 'ignoriert'; x.at = Date.now(); ruleSave(); } }; });
    q('[data-o]').forEach((b) => { b.onclick = () => { try { (UW.lightboxOpen || window.lightboxOpen)('/missions/' + b.dataset.o); } catch (e2) { window.open('/missions/' + b.dataset.o, '_blank'); } }; });

  }
  setTimeout(() => { try { renderWache(); } catch (e) {} }, 4000); setInterval(() => { try { renderWache(); } catch (e) {} }, 60e3);
  // ---------- Knöpfe für Rückmeldungen im Einsatzfenster ----------
  function quickReplyBar(doc, mid) {
    if (S.schnellAntworten === false || !doc || doc.getElementById('lssbot-qr')) return;
    const inp = doc.querySelector('[name="mission_reply[content]"]'); if (!inp) return;
    const isOwn = (lastMissions || []).some((m) => m.id === mid && m.user_id === GD.userId);
    const mtid = +((doc.body.innerHTML.match(/\/einsaetze\/(\d+)/) || [])[1] || -1);
    const cr = +((GD.missionTypes[String(mtid)] || {}).average_credits || 0);
    const hm = (t) => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    let endT = shared[mid] > Date.now() ? shared[mid] : 0;
    if (!endT && isOwn) { const bonus = bonusOn(); const big = bonus ? cr > 5000 : cr >= 5000; endT = Date.now() + (bonus ? (big ? 90 : 30) : (big ? 180 : 60)) * 60e3; }
    const othEnd = !isOwn ? endFromReplies(doc, VB_USERS[((lastMissions || []).find((m) => m.id === mid) || {}).user_id] || '') : null;
    const miss = ((doc.getElementById('missing_text') || {}).textContent || '').replace(/\s+/g, ' ').replace(/Fehlende Fahrzeuge:\s*/i, '').replace(/Fehlendes Personal:\s*/i, '· Personal: ').trim().slice(0, 220);
    const early = RULEV.filter((x) => x.mid === mid && (!x.st || x.st === 'offen'));
    const btns = [];
    if (isOwn) {
      btns.push(['⏱ ' + 'ELW ab ' + hm(endT), `ELW ab ${hm(endT)} Uhr`]);
      if (miss) btns.push(['📋 Fehlt noch', `Bitte noch: ${miss}`]);
      btns.push(['🏁 ELW darf kommen', 'ELW/FüKw darf jetzt kommen – danke an alle!']);
      btns.push(['🙏 Danke', pickText(['Danke für die Hilfe!', 'Vielen Dank fürs Mithelfen!', 'Danke euch!'])]);
    } else {
      btns.push(['👍 Komme', 'Bin mit Fahrzeugen unterwegs.']);
      if (othEnd && othEnd.t > Date.now()) btns.push(['⏱ warte bis ' + hm(othEnd.t), `ELW/FüKw von mir erst ab ${hm(othEnd.t)} Uhr.`]);
      btns.push(['🙏 Danke', 'Danke fürs Freigeben!']);
    }
    early.forEach((x) => btns.push([`⚠️ Hinweis an ${x.user}`, HINWEIS_TXT(x)]));
    const bar = doc.createElement('div'); bar.id = 'lssbot-qr';
    bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;margin:4px 0;';
    btns.forEach(([l, t]) => { const b = doc.createElement('button'); b.type = 'button'; b.className = 'btn btn-xs btn-default'; b.textContent = l; b.title = t; b.onclick = () => { inp.value = t; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); }; bar.appendChild(b); });
    const tip = doc.createElement('span'); tip.style.cssText = 'font-size:11px;opacity:.7;align-self:center;'; tip.textContent = 'LSS-Survivor: Knopf füllt das Feld – Senden machst du.'; bar.appendChild(tip);
    inp.parentElement.insertBefore(bar, inp);
  }
  function hookFrames() {
    document.querySelectorAll('iframe').forEach((f) => {
      if (f.__lssbotQr) return; f.__lssbotQr = true;
      const tryIt = () => { try { const w = f.contentWindow; const mm = w && w.location.pathname.match(/^\/missions\/(\d+)/); if (mm) quickReplyBar(w.document, +mm[1]); } catch (e) {} };
      f.addEventListener('load', tryIt); tryIt();
    });
  }
  let hfT = 0; try { new MutationObserver(() => { if (hfT) return; hfT = setTimeout(() => { hfT = 0; hookFrames(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  const ruleMsgAt = lsGet('lssbot_rule_msg', {});
  // ================================================================== Wächter: Tagesbericht und Warnungen
  const WATCH = lsGet('lssbot_watch', { reports: [], lastReport: '', wrongSig: '' });
  const saveWatch = () => lsSet('lssbot_watch', WATCH);
  const GEN_TYPES = new Set([0, 2, 5, 6, 9, 11, 12, 13, 15, 17, 18, 19, 20, 21, 22, 24, 25, 26, 28]); // Gebäude, die Einsätze erzeugen
  const allowedStates = () => (gebiet().length ? gebiet() : (S.rbSel || []));
  let lastWatch = 0, watchB = null, watchBAt = 0, missionSeen = null, outsideAt = [], outsideWarn = 0;
  // Zweiter Bot: eigene Fahrzeuge fahren los, ohne dass dieser Bot sie geschickt hat
  const prevFms = new Map(); let foreignAt = [], dupWarn = 0, dupPend = [];
  function dupCheck(apiVehicles) {
    if (S.waechter === false) return;
    const now = Date.now(), first = !prevFms.size;
    for (const v of apiVehicles) {
      const p = prevFms.get(v.id); prevFms.set(v.id, v.fms_real);
      if (first || v.fms_real !== 3 || p === 3 || p == null || v.target_type !== 'mission') continue;
      dupPend.push([v.id, now, v.building_id]);
    }
    // erst nach 90 s urteilen: die Alarmierung läuft noch, während das Fahrzeug schon auf Status 3 steht
    // (sonst zählt jedes eigene Fahrzeug, das ein paralleler Durchlauf zu früh sieht, als „fremd“)
    if (dupPend.some(([, t]) => now - t >= 90e3)) {
      const bOf = new Map(apiVehicles.map((v) => [v.id, v.building_id]));
      const sentB = new Set(); sentAt.forEach((t, id) => { if (t > now - 900e3 && bOf.has(id)) sentB.add(bOf.get(id)); }); // Zugfahrzeug sucht das Spiel selbst aus – an derselben Wache
      dupPend = dupPend.filter(([id, t, b]) => {
        if (now - t < 90e3) return true;
        if (!(sentAt.get(id) > t - 600e3) && !sentB.has(b)) foreignAt.push(t);
        return false;
      });
    }
    foreignAt = foreignAt.filter((t) => t > now - 600e3);
    if (foreignAt.length >= 12 && now - dupWarn > 2 * 3600e3) {
      dupWarn = now;
      log(`Wächter: ${foreignAt.length} eigene Fahrzeuge sind in 10 Min. losgefahren, ohne dass dieser Bot sie geschickt hat – läuft der Bot noch auf einem anderen Gerät?`, 'warn');
      notify('⚠️ Zweiter Bot?', `${foreignAt.length} Fahrzeuge wurden in 10 Minuten von woanders alarmiert. Läuft der Bot auf zwei Geräten gleichzeitig?`);
    }
  }
  async function watchTick(apiVehicles, force) {
    if (S.waechter === false) return;
    if (!force && Date.now() - lastWatch < 600e3) return;
    lastWatch = Date.now();
    const states = allowedStates();
    if (!watchB || Date.now() - watchBAt > 3600e3) {
      watchB = await getJSON('/api/buildings'); watchBAt = Date.now();
      let n = 0; for (const b of watchB) { if (GEN_TYPES.has(b.building_type) && bState[b.id] == null && n < 25) { n++; try { bState[b.id] = await stateAt(b.latitude, b.longitude); } catch (e) {} } }
      if (n) lsSet('lssbot_bstate', bState);
    }
    const B = watchB, gen = B.filter((b) => GEN_TYPES.has(b.building_type));
    const lsOn = new Set(B.filter((b) => b.building_type === 7 && b.enabled !== false).map((b) => b.id));
    const outsideB = (b) => states.length && bState[b.id] && bState[b.id] !== 'DE-?' && !states.includes(bState[b.id]);
    // 1) Wachen außerhalb, die an einer aktiven Leitstelle hängen (erzeugen dort Einsätze)
    if (states.length) {
      const wrong = gen.filter((b) => outsideB(b) && lsOn.has(b.leitstelle_building_id));
      const sig = wrong.map((b) => b.id).sort().join(',');
      if (wrong.length && sig !== WATCH.wrongSig) {
        WATCH.wrongSig = sig; saveWatch();
        log(`Wächter: ${wrong.length} Wachen außerhalb von ${states.join('/')} hängen an einer aktiven Leitstelle und erzeugen dort Einsätze – z. B. ${wrong.slice(0, 4).map((b) => b.caption).join(', ')}. Lösung: an eine abgeschaltete Leitstelle hängen.`, 'warn');
        notify('⚠️ Einsätze außerhalb', `${wrong.length} Wachen außerhalb von ${states.join('/')} erzeugen Einsätze (z. B. ${wrong.slice(0, 3).map((b) => b.caption).join(', ')}).`);
      }
      if (!wrong.length && WATCH.wrongSig) { WATCH.wrongSig = ''; saveWatch(); }
    }
    // 2) neue eigene Einsätze, deren nächste Wache außerhalb liegt
    const own = (lastMissions || []).filter((m) => m.user_id === GD.userId);
    if (!missionSeen) missionSeen = new Set(own.map((m) => m.id));
    for (const m of own) {
      if (missionSeen.has(m.id)) continue; missionSeen.add(m.id);
      let best = null, bd = Infinity; for (const b of gen) { const d = haversine(+m.latitude, +m.longitude, b.latitude, b.longitude); if (d < bd) { bd = d; best = b; } }
      if (best && outsideB(best)) outsideAt.push(Date.now());
    }
    outsideAt = outsideAt.filter((t) => t > Date.now() - 24 * 3600e3);
    if (outsideAt.filter((t) => t > Date.now() - 6 * 3600e3).length >= 5 && Date.now() - outsideWarn > 6 * 3600e3) {
      outsideWarn = Date.now();
      log(`Wächter: ${outsideAt.length} neue Einsätze außerhalb von ${states.join('/')} in 24 Std. – prüfen, welche Wachen dort Einsätze erzeugen`, 'warn');
    }
    // 3) Tagesbericht
    const hr = new Date().getHours();
    if (hr >= (+S.berichtUhr || 7) && WATCH.lastReport !== today()) {
      WATCH.lastReport = today();
      const y = new Date(Date.now() - 864e5).toLocaleDateString('sv-SE');
      const d = REPORT[y] || {};
      const earned = d.creditsStart != null && d.creditsEnde != null ? d.creditsEnde - d.creditsStart : null;
      const top = Object.keys(ENG).filter((k) => ENG[k] > 0).sort((a, b) => engValue(b) - engValue(a)).slice(0, 5).map((k) => `${keyLabel(k)} ${ENG[k]}×`);
      let under = []; try { under = await understaffedBuildings(B); } catch (e) {}
      const k24 = KAUF.filter((x) => x.t > Date.now() - 864e5);
      const nt = nightSummary();
      const lines = [
        nt,
        `Verdient gestern: ${earned != null ? fmt(earned) + ' Cr (Ø ' + fmt(earned / 24) + '/h)' : 'keine Daten'}`,
        `Alarme: ${fmt(d.alarme || 0)} · Käufe 24 h: ${k24.length} (${fmt(k24.reduce((a, x) => a + (+x.preis || 0), 0))} Cr)`,
        `Größte Engpässe: ${top.join(', ') || 'keine'}`,
        `Fahrzeuge ohne Besatzung: ${unmanned.size} · Wachen mit zu wenig Personal: ${under.length}`,
        `Offene Kauf-Ketten: ${KETTEN.length}${KETTEN.length ? ' (' + KETTEN.slice(0, 3).map((k) => tname(k.vt) + ' ' + k.wache).join(', ') + (KETTEN.length > 3 ? ' …' : '') + ')' : ''}`,
        `Einsätze außerhalb (24 h): ${outsideAt.length}`,
        `Fahrzeit: ${DRIVE.n >= 10 ? Math.round(DRIVE.kmS) + ' s/km aus ' + DRIVE.n + ' Fahrten' : 'lernt noch (' + (DRIVE.n || 0) + ' Fahrten)'}`,
      ];
      WATCH.reports.unshift({ day: y, t: Date.now(), lines }); WATCH.reports.length = Math.min(WATCH.reports.length, 14); saveWatch();
      log('Tagesbericht ' + y + ': ' + lines.join(' · '), 'ok');
      notify('📊 LSS-Survivor Tagesbericht', lines.join('\n'));
      try { renderReport(); } catch (e) {}
    }
  }
  // Nur ein Bot pro Browser: andere Tabs bleiben still
  const TAB_ID = Math.random().toString(36).slice(2);
  const tabLock = () => { try { return JSON.parse(localStorage.getItem('lssbot_tablock') || 'null'); } catch (e) { return null; } };
  setInterval(() => { if (running) lsSetRaw('lssbot_tablock', JSON.stringify({ id: TAB_ID, t: Date.now() })); }, 15000);
  window.addEventListener('beforeunload', () => { const l = tabLock(); if (l && l.id === TAB_ID) localStorage.removeItem('lssbot_tablock'); });
  // Sicherung alle 15 Min (nur der aktive Tab), dazu einmal kurz nach dem Start und beim Schließen
  const bkTick = () => { const l = tabLock(); if (!l || l.id === TAB_ID) backupNow(); };
  setTimeout(bkTick, 60e3); setInterval(bkTick, 15 * 60e3);
  window.addEventListener('beforeunload', bkTick);
  if (BK_RESTORED) setTimeout(() => log(`Bot-Daten waren gelöscht – Sicherung vom ${new Date(BK_RESTORED).toLocaleString('de-DE')} wiederhergestellt`, 'ok'), 3000);
  // ================================================================== Watchdog: lädt die Seite neu, wenn der Bot hängt
  let beat = Date.now(), errStreak = 0, wdStopped = false;
  function watchdogReload(why) {
    const hist = lsGet('lssbot_wd', []).filter((t) => t > Date.now() - 3600e3);
    if (hist.length >= 4) { // nicht endlos neu laden
      if (!wdStopped) { wdStopped = true; log('Watchdog: 4× in einer Stunde neu geladen – ich lade nicht weiter neu. Bitte nachsehen.', 'err'); push('🛑 LSS-Survivor hängt', 'Viermal in einer Stunde neu geladen, ohne Erfolg. Bitte am PC nachsehen. Grund: ' + why, true); }
      return;
    }
    hist.push(Date.now()); lsSet('lssbot_wd', hist);
    { const wl = lsGet('lssbot_wdlog', []).filter((t) => t > Date.now() - 7 * 864e5); wl.push(Date.now()); lsSet('lssbot_wdlog', wl); }
    log('Watchdog: ' + why + ' – Seite wird neu geladen', 'warn');
    push('🔄 LSS-Survivor neu geladen', why, true);
    lsSet('lssbot_running', 1);
    setTimeout(() => location.reload(), 4000);
  }
  setInterval(() => {
    if (!running || !S.watchdog) { beat = Date.now(); return; }
    const lim = Math.max(5, +S.watchdogMin || 15) * 60e3;
    if (Date.now() - beat > lim) { beat = Date.now(); watchdogReload(`seit ${Math.round(lim / 60e3)} Min. kein vollständiger Durchlauf`); }
  }, 60e3);
  const pageLoadedAt = Date.now();
  async function loop() {
    beat = Date.now();
    while (running) {
      try {
        await work(); beat = Date.now(); errStreak = 0; wdStopped = false;
        if (+S.neustartStd > 0 && Date.now() - pageLoadedAt > S.neustartStd * 3600e3) { // kontrolliert neu laden, zwischen zwei Durchläufen
          log(`Geplanter Neustart nach ${S.neustartStd} Std. – Seite wird neu geladen`, 'ok');
          lsSet('lssbot_running', 1); setTimeout(() => location.reload(), 2000); return;
        }
      } catch (e) {
        log('Fehler: ' + e.message, 'err'); errStreak++;
        if (errStreak >= 6 && S.watchdog) { errStreak = 0; watchdogReload('6 Fehler in Folge (' + e.message + ')'); }
        await sleep(15000);
      }
      // Wenn im letzten Durchgang nichts alarmiert werden konnte: länger pausieren.
      // Neue Einsätze, Statusmeldungen und Sprechwünsche werden über die Live-Ereignisse trotzdem sofort bearbeitet.
      const idle = lastPass && lastPass.sent === 0;
      if (running) await sleep(Math.max(1, S.pauseLeerlaufS) * 1000 * (idle ? (isNight() ? 12 : 6) : 1));
    }
  }
  function start(resume) {
    if (running) return;
    const lk = tabLock();
    if (lk && lk.id !== TAB_ID && Date.now() - lk.t < 45000) {
      if (!start.lockLogged) { start.lockLogged = 1; log('Bot läuft schon in einem anderen Tab – dieser Tab bleibt still und übernimmt, sobald der andere aufhört', 'warn'); }
      setTimeout(() => { if (!running) start(resume); }, 60000);
      return;
    }
    lsSetRaw('lssbot_tablock', JSON.stringify({ id: TAB_ID, t: Date.now() })); // darf den Start nie abbrechen (Speicher voll)
    localStorage.removeItem('lssbot_pause_until');
    if (!resume || !SESSION) newSession(); // neuer Start = neue Sitzung, Neuladen = weiter
    running = true; lsSet('lssbot_running', 1);
    // höchstens alle 12 Std. – Safari/iPad lädt Tabs oft neu, sonst sammelt sich nie ein Engpass an (und es wird nie passend gekauft)
    if (S.engpassResetStart && Date.now() - lsGet('lssbot_eng_reset_at', 0) > 12 * 3600e3) { lsSet('lssbot_eng_reset_at', Date.now()); [ENG, ENGC, ENGPOS, ENGPTS].forEach((o) => Object.keys(o).forEach((k) => delete o[k])); saveEng(); try { renderEng(); } catch (e) {} log('Engpässe zurückgesetzt (Neustart, höchstens alle 12 Std.)'); }
    log('Bot läuft' + (S.testmodus ? ' im Testmodus – es wird nichts abgeschickt' : '') + (S.verbandFR ? ' · Verband an' : ''), 'ok');
    updateUI(); loop(); fastLoop(); speechLoop(); maintLoop();
    const pk = [S.pushDiscord, S.pushTelegramToken, S.pushTelegramChat].join('|');
    if (pushOn() && lsGet('lssbot_push_ok', '') !== pk) {
      push('✅ LSS-Survivor verbunden', 'Ab jetzt kommen hier Meldungen zu Großeinsätzen, Engpässen, Bauten und Hängern.', true)
        .then((ok) => { if (ok) { lsSet('lssbot_push_ok', pk); log('Push: Testnachricht gesendet', 'ok'); } else log('Push: Testnachricht konnte nicht gesendet werden – Webhook/Token prüfen', 'err'); });
    }
  }
  function stop() { running = false; lsSet('lssbot_running', 0); if (SESSION) { SESSION.ende = Date.now(); lsSet('lssbot_session', SESSION); } log('Bot gestoppt'); updateUI(); renderReport(); }

  // ================================================================== Oberfläche (Shadow DOM, unabhängig vom Spiel-CSS)
  const ui = {};
  const SEL_OPTS = { profil: [['gross', 'Großes Konto'], ['neu', 'Neues Konto (sparsam, Aufbau)']] };
  const SECTIONS = [
    ['Allgemein', [
      ['profil', 'Profil', 'sel', 'Großes Konto oder neues Konto – Umschalten setzt passende Werte (Sparbesatzung, Aufbau-Modus, Kaufgrenzen …)'],
      ['spielgebiet', 'Spielgebiet', 'text', 'Bundesländer, z. B. DE-HH,DE-SH – nur dort teilen, kaufen, ausbauen und neu bauen (leer = überall)'],
      ['testmodus', 'Testmodus', 'bool', 'Zeigt nur an, schickt nichts ab'],
      ['autostart', 'Nach Neuladen weiterlaufen', 'bool'],
      ['pauseLeerlaufS', 'Pause zwischen Durchläufen', 'num', 'Sekunden'],
      ['anfragePauseMs', 'Abstand zwischen Anfragen', 'num', 'Millisekunden'],
      ['tempoAnpassen', 'Bei langsamem Spiel bremsen', 'bool', 'Abstand wird bei langen Ladezeiten bis 4× größer'],
      ['nachtModus', 'Nachtmodus', 'bool', 'zwischen „Nacht von“ und „bis“: kein Verbandschat, Umzüge öfter, längere Leerlauf-Pausen'],
      ['nachtVon', 'Nacht von', 'num', 'Uhr'],
      ['nachtBis', 'Nacht bis', 'num', 'Uhr'],
      ['altAufraeumen', 'Alte Einsätze außerhalb nachts aufräumen', 'bool', 'in der Nachtzeit (auch ohne Nachtmodus) dürfen weit entfernte freie Fahrzeuge zu Einsätzen an abgeschalteten Leitstellen fahren'],
      ['altAufraeumenKm', 'Aufräumen bis', 'num', 'km'],
    ]],
    ['Alarmierung', [
      ['alarmieren', 'Eigene Einsätze alarmieren', 'bool'],
      ['nurKomplett', 'Nur wenn alles verfügbar ist', 'bool', 'Gilt für neue Einsätze – bei laufenden wird Fehlendes immer nachgeschickt'],
      ['verbandTeilen', 'Einsätze im Verband freigeben', 'bool', 'nach Verbandsregeln: keine Kleinst-/reinen RD-Einsätze (außer Sonderfahrzeug fehlt), Rückmeldung „Offen bis …“'],
      ['bonusTage', '🎉 Bonus-Tage (x2-Event)', 'bool', 'alle Einsätze außer reinem RD freigeben – offen bis 5000 Cr 30 Min., darüber 1,5 Std. (statt 1/3 Std.)'],
      ['bonusBis', 'Bonus-Tage bis', 'text', 'z. B. 30.11. 18:00 oder 18:00 – danach automatisch aus (leer = bis du ausschaltest)'],
      ['teilenMinCredits', 'Freigeben ab', 'num', 'Credits (Durchschnitt) – kleinere Einsätze macht der Bot selbst'],
      ['teilenNachMin', 'Freigeben nach', 'num', 'Minuten, in denen der Bot ihn nicht komplett bedienen kann (0 = sofort)'],
      ['teilenEigeneFzg', 'Eigene Fahrzeuge bei Freigabe', 'num', '0 = so viele wie nötig – Schlussfahrzeug (ELW/FüKw) erst nach Ablauf'],
      ['teilenMaxProStd', 'Höchstens freigeben', 'num', 'Einsätze pro Stunde'],








      ['teilenAuffuellenMin', 'Vor Ablauf auffüllen', 'num', 'Minuten vor der Endzeit fehlende eigene Fahrzeuge schicken (ELW/FüKw erst nach Ablauf)'],
      ['teilenSW', 'Sicherheitswachen freigeben', 'bool', 'geplante Einsätze grundsätzlich, ohne Endzeit'],
      ['abziehen', 'Hängende Einsätze abziehen', 'bool', 'fehlt etwas, das nirgends frei ist: Fahrzeuge zurückholen (nicht bei freigegebenen)'],
      ['abziehenMin', 'Abziehen nach', 'num', 'Minuten ohne Fortschritt'],
      ['lukrativZuerst', 'Lukrative Einsätze zuerst', 'bool'],
      ['maxEntfernungKm', 'Max. Entfernung (alle)', 'num', 'km, 0 = egal'],
      ['nachladen', 'Weiter entfernte Fahrzeuge nachladen', 'bool', 'wenn in der Nähe nichts frei ist'],
      ['nachladenMaxKm', 'Nachladen bis', 'num', 'km, 0 = egal'],

      ['nefAb', 'NEF ab Wahrscheinlichkeit', 'num', '%'],
      ['rthAb', 'RTH ab Wahrscheinlichkeit', 'num', '%, 101 = nie'],
      ['optionaleAb', 'Optionale Fahrzeuge ab', 'num', '%'],
      ['swVorlaufS', 'Geplante Einsätze vorab schicken', 'num', 'Sekunden vor Beginn alles schicken (1800 = 30 Min.)'],
      ['swFrueh', 'Geplante: weite Anfahrt früher schicken', 'bool', 'Fahrzeuge mit langer Anfahrt so früh losschicken, dass sie vor Beginn da sind'],
      ['swPufferMin', 'Geplante: ankommen vor Beginn', 'num', 'Minuten Puffer'],
      ['swMaxVorlaufMin', 'Geplante: höchstens vorher schicken', 'num', 'Minuten vor Beginn'],
      ['swFehltMeldung', 'Geplante: melden, was fehlt', 'bool', 'in der letzten Stunde vor Beginn einmal im Einsatz schreiben, was noch fehlt – nicht im Verbandschat'],
      ['ignorierteFahrzeuge', 'Ignorierte Fahrzeug-IDs', 'text'],
      ['ignorierteEinsatztypen', 'Ignorierte Einsatztyp-IDs', 'text'],
      ['eigeneBegriffe', 'Eigene Begriffe', 'text', 'JSON, z. B. {"gw-xyz": "firetrucks"}'],
    ]],
    ['Coins (echtes Geld!)', [





    ]],
    ['Verband', [
      ['verbandFR', 'Bei Verbandseinsätzen mitfahren', 'bool'],
      ['lueckenFueller', 'Lückenfüller im Verband', 'bool', 'fehlen einem Verbandseinsatz nur noch wenige Fahrzeuge, genau die schicken – ELW/FüKw erst nach der angekündigten Endzeit'],
      ['lueckeMax', 'Lücke = höchstens', 'num', 'fehlende Fahrzeuge'],
      ['verbandPumpen', 'Pumpen-Hilfe im Verband', 'bool', 'freie Schmutzwasserpumpen zu Verbandseinsätzen schicken, denen Pumpen fehlen'],
      ['lehrgangTeilen', 'Freie Lehrgangsplätze teilen', 'bool', 'kostenlos für den Verband, kürzeste Freigabedauer – nicht bei dringenden Lehrgängen (Fahrzeug steht)'],
      ['verbandMinCredits', 'Nur ab Credits', 'num', 'Ø-Credits des Einsatzes'],
      ['frMaxKm', 'Max. Entfernung Verbandseinsätze', 'num', 'km (läuft der Einsatz-Timer, zählt die Restzeit), 0 = egal'],
      ['frTypen', 'First-Responder-Typen', 'text', 'Fahrzeugtyp-IDs'],
      ['frAlleTypen', 'Verband: auch andere Fahrzeuge als First Responder', 'bool', 'wenn kein bevorzugter Typ frei ist – nie ELW/FüKw, Anhänger oder Rettungsdienst'],
    ]],
    ['Weitere Aufgaben', [
      ['transporte', 'Sprechwünsche bearbeiten', 'bool'],
      ['autoWerben', 'Automatische Personalwerbung sicherstellen', 'bool', 'schaltet sie bei Wachen ein, wo sie aus ist'],
      ['personalAusgleich', 'Personal-Ausgleich zwischen Wachen', 'bool', 'verschiebt Leute ohne Ausbildung von Wachen mit Reserve an Wachen mit leeren Plätzen – nur das kostenlose Wochen-Kontingent, nie Coins'],
      ['ausgleichMax', 'Personal-Ausgleich: höchstens je Wache und Durchlauf', 'num'],
      ['fertigMeldungen', 'Fertig-Meldungen (Erweiterung, Lager, Lehrgang)', 'bool', 'Push-Meldung und sofort Personal zuweisen, einschalten, Käufe nachholen'],
      ['creditsSchutz', 'Credits-Schutz bei Verbandseinsätzen', 'bool', 'holt nie das letzte eigene Fahrzeug aus einem Verbandseinsatz (z. B. /zurueck)'],
      ['altMinStd', 'Alteinsatz ab Std. nach Endzeit', 'num', 'erst als Alteinsatz zählen, wenn die Endzeit seit so vielen Stunden vorbei ist (Standard 2)'],
      ['altModus', 'Alteinsatz-Modus', 'bool', 'NUR freigegebene Verbandseinsätze mit abgelaufener Endzeit (eigene + mit Beteiligung) bedienen – Fehlendes inkl. ELW; Liste unter Übersicht → 🕰 Alteinsätze, Telegram /alt an|aus'],
      ['eventModus', 'Verbands-Events voll bedienen', 'bool', 'Event-Einsätze (Verbandseinsätze ohne Besitzer) sofort mit allem füllen, auch ELW – keine Endzeit, keine Rückmeldung (Regel 3.6)'],
      ['segElwAb', 'ELW 1 (SEG) schicken ab Patienten', 'num', 'zu eigenen, nicht freigegebenen Einsätzen – übernimmt vor Ort die Krankenhaus-Zuweisung (0 = aus)'],
      ['segElwKm', 'ELW 1 (SEG) höchstens km', 'num'],
      ['sollAnheben', 'Sollstärke an Fahrzeuge anpassen', 'bool', 'hebt die Sollstärke an, wo sie unter der vollen Besatzung aller Fahrzeuge liegt (nur anheben, kostet nichts)'],
      ['autoZuweisung', 'Fahrzeuge voll besetzen', 'bool', 'freies Personal bis zur Höchstbesatzung zuweisen'],
      ['besatzungTauschen', 'Falsch besetzte Fahrzeuge umbesetzen', 'bool', 'Unausgebildete gegen freie Ausgebildete tauschen, wenn das Spiel das Fahrzeug ablehnt'],
      ['sparBesatzung', 'Sparbesatzung (neues Konto)', 'bool', 'erst alle Fahrzeuge mit Mindestbesatzung fahrbereit machen, dann voll besetzen'],
      ['umsetzen', 'Ausgebildete umsetzen', 'bool', 'aus normalen Fahrzeugen in Sonderfahrzeuge – Spender bleibt fahrbereit und wird nachgefüllt'],
      ['autoAusbildung', 'Personal automatisch ausbilden', 'bool', 'eigene Schulen kostenlos'],
      ['volleKlassen', 'Klassen voll machen', 'bool', 'bis 10 Leute pro Lehrgang als Reserve'],
      ['klassenraeume', 'Klassenräume dazubauen', 'bool', 'wenn Lehrgänge auf einen freien Raum warten (400.000 Cr, über der Reserve)'],
      ['verbandLehrgaenge', 'Verbandslehrgänge mitnutzen', 'bool', 'freie Plätze in passenden Lehrgängen'],
      ['verbandLehrgangMaxCr', 'Verbandslehrgang höchstens', 'num', 'Credits pro Tag und Teilnehmer'],
      ['verbandMaxProLehrgang', 'Eigene Leute pro Verbandslehrgang', 'num', 'höchstens – Rest bleibt für andere frei'],
      ['status6Zurueck', 'Fahrzeuge aus Status 6 zurückholen', 'bool', 'nur Typen, die gerade knapp sind'],
      ['khFachabteilung', 'Krankenhaus nach Fachabteilung', 'bool', 'und freien Betten wählen'],
      ['benachrichtigen', 'Benachrichtigungen', 'bool', 'Großeinsätze, Engpässe, Realbau'],
      ['notifyMinCredits', 'Großeinsatz ab Credits', 'num'],
      ['gefangeneEntlassen', 'Gefangene entlassen', 'bool'],
      ['belohnungen', 'Tagesbonus & Aufgaben', 'bool'],




      ['berichtUhr', 'Tagesbericht ab', 'num', 'Uhr'],
      ['anhaengerKoppeln', 'Anhänger automatisch koppeln', 'bool'],
      ['umziehen', 'Ungenutzte Fahrzeuge verlegen', 'bool', 'kostenlos an eine Wache, wo der Typ gerade fehlt'],
      ['regelWaechter', 'Verbandsregel-Wächter', 'bool', 'erkennt, wer ELW/FüKw vor der Endzeit schickt'],
      ['regelVerband', 'Wächter auch für Verbandseinsätze', 'bool', 'auch Einsätze anderer prüfen (Endzeit aus deren Rückmeldung), gedrosselt'],
      ['wacheWidget', 'Fenster „Zu früh“ anzeigen', 'bool', 'unten links, mit Knöpfen Hinweis / ignorieren'],
      ['schnellAntworten', 'Rückmelde-Knöpfe im Einsatz', 'bool', 'ELW ab …, Fehlt noch, Danke … – füllt nur das Feld'],

      ['einKlickAlarm', 'Ein-Klick-Alarm', 'bool', 'Der „Alarm“-Knopf in der Einsatzliste schickt sofort alles Nötige. Geht es nicht komplett, kommt eine Meldung mit dem, was fehlt. Umschalt+Klick öffnet das Einsatzfenster wie gewohnt'],
      ['swAdmin', 'Sprechwunsch-Admin-Fenster', 'bool', 'eigenes Fenster neben dem Bot: alle offenen Verbands-Sprechwünsche mit Besitzer und Wartezeit; ist der Besitzer offline, kannst du den Patienten dort entlassen'],
      ['swAnzeige', 'Sprechwünsche: Besitzer & Wartezeit', 'bool', 'zeigt bei [Verband]-Sprechwünschen im Funk, wem das Fahrzeug gehört und wie lange der Wunsch schon offen ist'],
      ['swRueckmeldung', 'Geplante Einsätze: Rückmeldung im Einsatz', 'bool', '„Meine Fahrzeuge kommen ca. 30 Min. vor Beginn“ – nicht im Verbandschat'],


      ['umzugMax', 'Max. Umzüge', 'num', 'alle 6 Std.'],


    ]],
    ['Push aufs Handy', [
      ['pushDiscord', 'Discord-Webhook-URL', 'text', 'Server → Integrationen → Webhooks'],
      ['pushTelegramToken', 'Telegram-Bot-Token', 'text', 'von @BotFather'],
      ['pushTelegramChat', 'Telegram-Chat-ID', 'text'],
      ['pushHilfe', 'Push bei Hilfe aus dem Verband', 'bool', 'wenn jemand auf deine Chat-Anfrage hin etwas schickt'],
      ['tgBefehle', 'Telegram-Befehle', 'bool', '/status, /engpass, /kauf, /nacht an|aus, /stop, /start – nur aus deinem eigenen Chat'],
      ['tgKaufKnoepfe', 'Kaufvorschläge mit Knöpfen', 'bool', '✅ Kaufen / ❌ Ablehnen direkt in Telegram'],
      ['pushRuhe', 'Ruhezeit nachts', 'bool', 'zwischen „Nacht von“ und „bis“ nur Wichtiges (Hänger, Erwähnungen), Rest morgens gesammelt'],
      ['pushWarnungen', 'Warnungen', 'bool', 'Verdienst unter 50 % des Schnitts oder viele wartende Einsätze'],
      ['pushWarteAb', 'Warnen ab wartenden Einsätzen', 'num'],
    ]],
    ['Ausbau & Einkauf', [
      ['creditReserve', 'Credit-Reserve', 'num', 'Darunter wird nie gekauft'],
      ['fahrzeugkauf', 'Fahrzeuge nach Vorlage kaufen', 'bool'],
      ['vorlagen', 'Vorlagen je Wachentyp', 'area', 'Wachentyp → Fahrzeug: Anzahl'],
      ['engpassKauf', 'Engpässe automatisch kaufen', 'bool'],
      ['engpassResetStart', 'Engpässe bei Neustart zurücksetzen', 'bool', 'Zähler beginnen bei jedem Start/Neuladen von vorn'],
      ['engpassSchwelle', 'Engpass kaufen ab', 'num', '× gefehlt'],
      ['kaufVorschau', 'Kaufvorschau', 'bool', 'nur im Reiter „Käufe“ vormerken, was gekauft oder gebaut würde – nichts kaufen, nichts bauen'],
      ['kaufMaxTag', 'Höchstens pro Tag', 'num', 'Credits für Fahrzeugkäufe und Bauten'],
      ['kaufMaxKm', 'Höchstens so weit vom Engpass', 'num', 'km – weiter entfernte Wachen bekommen nichts (0 = egal)'],
      ['bauAutoBis', 'Ausbauten ohne Rückfrage bis', 'num', 'Credits je Ausbaustufe/Erweiterung – neue Gebäude fragen immer (0 = alles fragen)'],
      ['kaufAutoBis', 'In der Vorschau ohne Rückfrage kaufen bis', 'num', 'Credits je Fahrzeug – teurere Fahrzeuge und alle Bauten warten auf „Kaufen“ (0 = alles fragen)'],
      ['engpassAusbau', 'Engpässe mit Erweiterung lösen', 'bool', 'baut die Erweiterung/Stellplätze, die das fehlende Fahrzeug braucht'],
      ['engpassNeubau', 'Notfalls neues Gebäude bauen', 'bool', 'z. B. Hubschrauberstation – erst wenn entgangene Credits ≥ Baupreis'],
      ['rbPersonalWarten', 'Neubau pausieren ab', 'num', 'Wachen mit Fahrzeugen ohne Personal (Realbau & Neubau)'],

      ['ungenutztTage', 'Ungenutzte Fahrzeuge nach', 'num', 'Tagen ohne Einsatz: im Bericht zeigen, dort nichts nachkaufen'],
      ['wacheAusbauen', 'Wachen bei vollem Stellplatz ausbauen', 'bool', 'eine Stufe, dann Fahrzeug kaufen'],
      ['erweiterungenAktivieren', 'Erweiterungen automatisch einsatzbereit', 'bool', 'sobald passende Fahrzeuge mit Besatzung da sind – sonst bleiben sie aus'],
      ['ausbau', 'Neue Erweiterungen kaufen', 'bool'],
      ['maxKaeufeProDurchlauf', 'Max. Käufe pro Einkauf', 'num', 'alle 30 Minuten'],
    ]],
  ];

  const CSS = `
:host{all:initial}
.dock{font:13px/1.45 Inter,"Segoe UI",system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif;color:#e6edf5}
.dock .panel{width:var(--dw)!important;height:var(--dh);box-sizing:border-box;overflow:auto;border-radius:10px;backdrop-filter:none;-webkit-backdrop-filter:none;background:#151f2b;border:1px solid #2a3b50;box-shadow:0 4px 18px rgba(0,0,0,.45);scrollbar-width:thin;scrollbar-color:#2f4257 transparent}
.dock .panel::-webkit-scrollbar{width:8px}.dock .panel::-webkit-scrollbar-thumb{background:#2f4257;border-radius:8px}
.dock .head{position:sticky;top:0;z-index:3;height:46px;box-sizing:border-box;padding:0 15px;gap:8px;cursor:default;background:#1b2838;border-bottom:1px solid #2a3b50}
.dock .logo{width:20px;height:20px;border-radius:5px;font-size:11px;box-shadow:none}
.dock .title{font-size:13px;font-weight:600;letter-spacing:.2px;display:flex;align-items:baseline;gap:8px}.dock .title small{display:inline;font-size:11.5px;color:#93a7bd}
.dock .pill{font-size:10.5px;padding:2px 8px;border-radius:5px}.dock .min,.dock .wide-btn{display:none}
.dock .tabs{position:sticky;top:46px;z-index:2;gap:0;padding:0 10px;background:#151f2b;border-bottom:1px solid #2a3b50}
.dock .tab{flex:none;padding:10px 12px 9px;border-radius:0;font:600 12.5px inherit;font-family:inherit;color:#93a7bd;background:transparent;border-bottom:2px solid transparent;margin-bottom:-1px}
.dock .tab:hover{background:transparent;color:#e6edf5}.dock .tab.on{background:transparent;color:#fff;border-bottom-color:#3b82f6}
.dock .body{padding:10px 15px 12px}
.dock .btn{border-radius:6px;padding:8px 14px;font-weight:600;box-shadow:none!important;transform:none!important}
.dock .btn.go{background:#15803d}.dock .btn.stop{background:#b91c1c}
.dock .btn.ghost{background:#223246;border:1px solid #2a3b50;color:#e6edf5;padding:7px 12px}.dock .btn.ghost:hover{background:#2b4058}.dock .btn.ghost.on{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
.dock .kpi,.dock .tile{background:#1b2838;border:1px solid #2a3b50;border-radius:8px}.dock .tile{border-left-width:3px}
.dock .tile.green{border-left-color:#22c55e}.dock .tile.yellow{border-left-color:#f59e0b}.dock .tile.red{border-left-color:#ef4444}
.dock input,.dock select,.dock textarea{background:#0d141c!important;border:1px solid #2a3b50!important;border-radius:7px!important;color:#e6edf5!important}
.dock .log{height:calc(var(--dh) - 190px)}.dock .set,.dock .report,.dock .bau{max-height:calc(var(--dh) - 170px)}
.dock.collapsed .panel{display:block!important}.dock.collapsed .mini{display:none!important}
.wide .panel{width:760px}.wide .set{max-height:68vh}.wide .log{height:62vh}.wide .report,.wide .bau{max-height:68vh}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.wide .tiles{grid-template-columns:repeat(4,1fr)}
.tile{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-left:3px solid #64748b;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:1px;min-width:0}
.tile b{font-size:16px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile span{font-size:10.5px;color:#8f9aa8;text-transform:uppercase;letter-spacing:.5px}
.tile em{font-style:normal;font-size:11px;color:#a3adba;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.green{border-left-color:#22c55e}.tile.yellow{border-left-color:#eab308}.tile.red{border-left-color:#ef4444}
.subnav{display:flex;gap:4px;margin:0 0 8px}.subnav button{flex:1;padding:6px 0;border:0;border-radius:8px;background:rgba(255,255,255,.05);color:#8f9aa8;font:600 11.5px inherit;font-family:inherit;cursor:pointer}.subnav button.on{background:rgba(129,140,248,.22);color:#fff}
.logbar{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-bottom:6px}
.logbar a{font-size:11px;font-weight:600;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.05);color:#8f9aa8;cursor:pointer}.logbar a.on{background:rgba(129,140,248,.25);color:#fff}
.logbar input{flex:1;min-width:90px;width:auto}
.almrow{border-bottom:1px solid rgba(127,127,127,.25);padding:6px 2px;display:flex;gap:6px;align-items:flex-start}.almrow .am{flex:1;min-width:0}.almrow .at{font-weight:600;cursor:pointer}.almrow .at:hover{text-decoration:underline}.almrow .ax{font-size:11px;opacity:.85;margin-top:2px}.almrow .miss{color:#ff8a80}.almrow .ok{color:#8bd48b}.almrow .drv{color:#ffd27a}.almrow .shr{color:#9ecbff}.almrow button{flex:none;font-size:11px;padding:3px 7px}
.diag-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:12px}
.diag-box{background:#151a22;color:#e6e9ef;border-radius:12px;padding:14px;width:min(720px,100%);max-height:90vh;display:flex;flex-direction:column;gap:8px;font:13px system-ui,sans-serif}
.diag-box textarea{width:100%;height:55vh;font:11px ui-monospace,monospace;background:#0b0e13;color:#cfd6e0;border:1px solid #2a3140;border-radius:8px;padding:8px;box-sizing:border-box}
.diag-box .row{display:flex;gap:6px;flex-wrap:wrap}
.logbar a.diag{margin-left:auto;background:rgba(52,211,153,.18);color:#a7f3d0}
.log .l.q-hide{display:none}
.log[data-f="imp"] .l[data-k="info"],.log[data-f="imp"] .l[data-k="wait"]{display:none}
.log[data-f="alarm"] .l:not([data-k="alarm"]),.log[data-f="fr"] .l:not([data-k="fr"]),.log[data-f="buy"] .l:not([data-k="buy"]),.log[data-f="err"] .l:not([data-k="err"]){display:none}
.log[data-f="warn"] .l:not([data-k="warn"]):not([data-k="wait"]){display:none}
.setq{width:100%!important;margin-bottom:8px}
details.grp{border:1px solid rgba(255,255,255,.07);border-radius:10px;margin-bottom:6px;background:rgba(255,255,255,.02)}
details.grp>summary{list-style:none;cursor:pointer;padding:8px 10px;font-weight:650;font-size:12.5px;display:flex;justify-content:space-between;align-items:center}
details.grp>summary::-webkit-details-marker{display:none}
details.grp>summary:after{content:'▸';color:#8f9aa8;margin-left:8px}details.grp[open]>summary:after{content:'▾'}
details.grp .chg-n{font-style:normal;font-size:10.5px;color:#a5b4fc;font-weight:600;margin-left:auto}
.grp-body{padding:0 10px 6px}
.field.chg .lab b:after{content:' ●';color:#818cf8;font-size:9px;vertical-align:middle}
.done2{margin-top:0}
*{box-sizing:border-box;margin:0;padding:0}
.wrap{position:fixed;z-index:2147483000;font:13px/1.45 -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Segoe UI",Roboto,sans-serif;color:#e8ecf1;-webkit-font-smoothing:antialiased}
.panel{width:384px;background:rgba(17,21,28,.86);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);border:1px solid rgba(255,255,255,.08);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.25);overflow:hidden}
.head{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:grab;user-select:none;border-bottom:1px solid rgba(255,255,255,.06)}
.head:active{cursor:grabbing}
.logo{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#ff5f45,#c2185b);display:grid;place-items:center;font-size:15px;box-shadow:0 4px 12px rgba(230,60,70,.35)}
.title{flex:1;font-weight:650;font-size:14px;letter-spacing:.2px}
.title small{display:block;font-weight:450;font-size:11px;color:#8f9aa8;letter-spacing:0}
.pill{font-size:10.5px;font-weight:700;letter-spacing:.6px;padding:3px 9px;border-radius:999px}
.pill.test{background:rgba(255,184,0,.14);color:#ffc53d;border:1px solid rgba(255,184,0,.35)}
.pill.live{background:rgba(46,204,113,.14);color:#4ade80;border:1px solid rgba(46,204,113,.35)}
.icon{width:28px;height:28px;border-radius:8px;border:0;background:transparent;color:#8f9aa8;font-size:16px;cursor:pointer;display:grid;place-items:center}
.icon:hover{background:rgba(255,255,255,.07);color:#fff}
.tabs{display:flex;flex-wrap:wrap;gap:4px;padding:8px 10px 0}
.tab{flex:1;padding:7px 0;border:0;border-radius:9px;background:transparent;color:#8f9aa8;font:600 12px inherit;font-family:inherit;cursor:pointer}
.tab:hover{color:#dfe6ee;background:rgba(255,255,255,.04)}
.tab.on{background:rgba(255,255,255,.08);color:#fff}
.body{padding:12px 14px 14px}
.row{display:flex;gap:8px;align-items:center}
.btn{border:0;border-radius:11px;padding:11px 14px;font:650 13px inherit;font-family:inherit;cursor:pointer;transition:transform .08s ease,filter .15s ease;color:#fff}
.btn:active{transform:scale(.98)}
.btn.go{flex:1;background:linear-gradient(135deg,#22c55e,#16a34a);box-shadow:0 6px 18px rgba(34,197,94,.28)}
.btn.stop{flex:1;background:linear-gradient(135deg,#f43f5e,#be123c);box-shadow:0 6px 18px rgba(244,63,94,.28)}
.btn.ghost{background:rgba(255,255,255,.06);color:#dfe6ee;border:1px solid rgba(255,255,255,.08);padding:10px 12px}
.btn.ghost:hover{background:rgba(255,255,255,.1)}
.btn.ghost.on{background:rgba(99,102,241,.18);border-color:rgba(129,140,248,.45);color:#c7d2fe}
.status{display:flex;align-items:center;gap:8px;margin:10px 2px 2px;color:#8f9aa8;font-size:11.5px;min-height:16px}
.dot{width:8px;height:8px;border-radius:50%;background:#64748b;flex:none}
.dot.run{background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.6);animation:pulse 1.8s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.55)}70%{box-shadow:0 0 0 8px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
.last{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.kpi{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:9px 10px}
.kpi b{display:block;font-size:16px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kpi span{font-size:10.5px;color:#8f9aa8;text-transform:uppercase;letter-spacing:.5px}
.chart{margin-top:10px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:8px 10px}
.chart .cap{display:flex;justify-content:space-between;font-size:10.5px;color:#8f9aa8;text-transform:uppercase;letter-spacing:.5px}
.chart svg{display:block;width:100%;height:46px;margin-top:4px}
h4{font-size:10.5px;font-weight:700;color:#8f9aa8;text-transform:uppercase;letter-spacing:.7px;margin:14px 2px 7px;display:flex;justify-content:space-between;align-items:center}
h4 a{color:#818cf8;font-weight:600;text-transform:none;letter-spacing:0;cursor:pointer}
.eng{display:flex;flex-direction:column;gap:6px}
.eng .it{display:grid;grid-template-columns:1fr auto;gap:2px 8px;font-size:12px}
.eng .bar{grid-column:1/3;height:4px;border-radius:4px;background:rgba(255,255,255,.06);overflow:hidden}
.eng .bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#f59e0b,#ef4444)}
.eng .n{color:#fbbf24;font-weight:650;font-variant-numeric:tabular-nums}
.empty{color:#64748b;font-size:12px;padding:4px 2px}
.log{height:300px;overflow:auto;font:11.5px/1.5 ui-monospace,"SF Mono",Menlo,monospace;padding:2px}
.log .l{display:flex;gap:8px;padding:3px 6px;border-radius:6px}
.log .l:hover{background:rgba(255,255,255,.04)}
.log .t{color:#5b6573;flex:none}
.log .m{color:#cdd5df;word-break:break-word}
.log .ok .m{color:#86efac}.log .warn .m{color:#fcd34d}.log .err .m{color:#fca5a5}.log .buy .m{color:#93c5fd}.log .fr .m{color:#c4b5fd}
.set{max-height:400px;overflow:auto;padding-right:4px}
.sec{margin-bottom:6px}
.field{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.05)}
.field.col{flex-direction:column;align-items:stretch}
.lab{display:flex;flex-direction:column}
.lab b{font-weight:550;font-size:12.5px;color:#e8ecf1}
.lab i{font-style:normal;font-size:11px;color:#7c8796}
input[type=text],input[type=number],textarea{background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.1);border-radius:8px;color:#fff;font:12px inherit;font-family:inherit;padding:6px 8px;outline:none;width:150px}
input[type=number]{width:96px;text-align:right}
textarea{width:100%;min-height:86px;font:11.5px/1.45 ui-monospace,Menlo,monospace;resize:vertical;margin-top:6px}
input:focus,textarea:focus{border-color:#818cf8;box-shadow:0 0 0 3px rgba(129,140,248,.2)}
.sw{position:relative;width:38px;height:22px;flex:none}
.sw input{opacity:0;width:0;height:0}
.sw span{position:absolute;inset:0;border-radius:999px;background:rgba(255,255,255,.14);transition:.2s;cursor:pointer}
.sw span:before{content:"";position:absolute;width:18px;height:18px;left:2px;top:2px;border-radius:50%;background:#fff;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.4)}
.sw input:checked+span{background:#22c55e}
.sw input:checked+span:before{transform:translateX(16px)}
.mini{display:none;align-items:center;gap:9px;padding:9px 14px 9px 10px;background:rgba(17,21,28,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.08);border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.4);cursor:pointer;font-weight:600}
.mini .logo{width:24px;height:24px;font-size:13px;border-radius:50%}
.collapsed .panel{display:none}.collapsed .mini{display:flex}
.hint{font-weight:500;text-transform:none;letter-spacing:0;color:#64748b}
.land{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid rgba(255,255,255,.05);opacity:.7}
.land.sel{opacity:1}
.lname{font-size:12.5px;font-weight:550}
.sw.sm{width:32px;height:18px}.sw.sm span:before{width:14px;height:14px}.sw.sm input:checked+span:before{transform:translateX(14px)}
.chip{font-size:10.5px;font-weight:650;padding:2px 8px;border-radius:999px;white-space:nowrap}
.chip.offen{background:rgba(148,163,184,.14);color:#cbd5e1}
.chip.arbeit{background:rgba(59,130,246,.16);color:#93c5fd}
.chip.fertig{background:rgba(34,197,94,.16);color:#86efac}
.chip.load{background:rgba(234,179,8,.16);color:#fde047}
.acts{display:flex;gap:2px}
.mini-btn{width:22px;height:22px;border:0;border-radius:6px;background:rgba(255,255,255,.06);color:#cbd5e1;cursor:pointer;font-size:12px;line-height:1}
.mini-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.rbrow{padding:6px 4px;border-bottom:1px solid rgba(255,255,255,.05)}
.rbrow.test{opacity:.65}
.rbname{font-size:12.5px;font-weight:550}
.rbmeta{font-size:11px;color:#8f9aa8}
.banner{background:rgba(34,197,94,.14);border:1px solid rgba(34,197,94,.35);color:#86efac;border-radius:10px;padding:8px 10px;margin-bottom:8px;font-weight:600}
.rbset{max-height:460px}
.report{max-height:420px;overflow:auto}
.bau{max-height:420px;overflow:auto}
.bau .bt{display:flex;gap:4px;margin:8px 0 6px}.bau .bt button{flex:1;padding:5px 0;border:0;border-radius:7px;background:rgba(255,255,255,.05);color:#8f9aa8;font:600 11.5px inherit;font-family:inherit;cursor:pointer}.bau .bt button.on{background:rgba(129,140,248,.22);color:#fff}
.bau .bx{display:grid;grid-template-columns:1fr auto;gap:1px 8px;padding:6px 9px;border-radius:8px;background:rgba(255,255,255,.05);cursor:pointer;margin-bottom:4px}.bau .bx:hover{background:rgba(255,255,255,.09)}
.bau .bx b{font-weight:600;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bau .bx em{font-style:normal;font-size:11px;color:#8f9aa8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bau .bx .r{text-align:right;color:#a5b4fc;font-variant-numeric:tabular-nums;font-size:11.5px;font-weight:600}.bau .bx .soon{color:#4ade80}.bau .bx .act{grid-column:1/3;display:flex;gap:6px;margin-top:5px}.bau .bx .act button{flex:1;padding:5px 0;border:0;border-radius:7px;font:600 11.5px inherit;font-family:inherit;cursor:pointer;background:rgba(255,255,255,.07);color:#cbd5e1}.bau .bx .act button[data-a=ok]{background:rgba(34,197,94,.22);color:#bbf7d0}.bau .bx .act button:disabled{opacity:.5}.bau .bx .warn{color:#fbbf24}
.sess-head{font-size:11.5px;color:#8f9aa8;margin:2px 0 8px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
.kpi{background:rgba(255,255,255,.05);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}
.kpi b{font-size:15px;font-variant-numeric:tabular-nums}.kpi span{font-size:11px;color:#8f9aa8}
.sh-head{margin-top:12px;font-size:11.5px;color:#8f9aa8;font-weight:650}
.sh-list{display:flex;flex-direction:column;gap:4px;margin-top:6px}
.sh-it{display:flex;flex-direction:column;padding:6px 9px;border-radius:8px;background:rgba(255,255,255,.05);cursor:pointer;color:#e6edf3;text-decoration:none}
.sh-it:hover{background:rgba(255,255,255,.09)}.sh-it em{font-style:normal;font-size:11px;color:#8f9aa8}
.day-sum{margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08);font-size:11.5px;color:#cbd5e1}
table.rep{width:100%;border-collapse:collapse;font-size:11.5px;font-variant-numeric:tabular-nums}
table.rep th{color:#8f9aa8;font-weight:650;text-align:right;padding:6px 6px;border-bottom:1px solid rgba(255,255,255,.08);white-space:nowrap}
table.rep td{padding:6px 6px;border-bottom:1px solid rgba(255,255,255,.05);text-align:right;white-space:nowrap}
table.rep td:first-child,table.rep th:first-child{text-align:left;color:#cbd5e1}
.tabs .tab{font-size:11px;padding:7px 5px;flex:1 1 auto}
::-webkit-scrollbar{width:8px}::-webkit-scrollbar-thumb{background:rgba(255,255,255,.12);border-radius:8px}::-webkit-scrollbar-track{background:transparent}
`;

  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function logRow({ t, msg, cls }) {
    const r = el('div', 'l ' + (cls || ''));
    const wait = /fehlt noch|übersprungen|warte mit|nichts frei|hängt seit/.test(msg);
    r.dataset.k = cls === 'err' ? 'err' : cls === 'buy' ? 'buy' : cls === 'fr' ? 'fr' : /alarmiert/.test(msg) ? 'alarm' : wait ? 'wait' : cls === 'warn' ? 'warn' : 'info';
    const a = el('span', 't'); a.textContent = t; const b = el('span', 'm'); b.textContent = msg; r.append(a, b);
    const q = ui.wrap && ui.wrap.querySelector('.logq'); if (q && q.value.trim() && !msg.toLowerCase().includes(q.value.trim().toLowerCase())) r.classList.add('q-hide');
    return r;
  }

  function buildUI() {
    const host = document.createElement('div');
    host.id = 'lssbot-host';
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style'); style.textContent = CSS; root.appendChild(style);
    const pos = lsGet('lssbot_pos', { right: 18, bottom: 18 });
    const wrap = el('div', 'wrap' + (lsGet('lssbot_collapsed', false) ? ' collapsed' : ''));
    const place = (p) => { wrap.style.left = wrap.style.top = wrap.style.right = wrap.style.bottom = ''; Object.entries(p).forEach(([k, v]) => { wrap.style[k] = v + 'px'; }); };
    place(pos);
    wrap.innerHTML = `
<div class="panel">
  <div class="head"><div class="logo">🚒</div><div class="title">LSS-Survivor <span class="ver" style="font-size:10px;font-weight:400;opacity:.6">v${(typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '3.0.9'}</span><small class="sub">bereit</small></div><span class="pill test">TEST</span><button class="icon wide-btn" title="Breit / schmal (Alt+Shift+W)">↔</button><button class="icon min" title="Minimieren">–</button></div>
  <div class="tabs"><button class="tab on" data-t="ov">Übersicht</button><button class="tab" data-t="eins">Einsätze</button><button class="tab" data-t="alm">Alarmiert</button><button class="tab" data-t="pers">Personal</button><button class="tab" data-t="kauf">Einkauf</button><button class="tab" data-t="ana">Analyse</button><button class="tab" data-t="log">Protokoll</button><button class="tab" data-t="set">⚙︎</button></div>
  <div class="body">
    <div class="pane" data-p="ov">
      <div class="row"><button class="btn go start">▶ Starten</button><button class="btn ghost verband">Verband</button><button class="btn ghost nacht">🌙</button></div>
      <div class="status"><span class="dot"></span><span class="last">Bereit</span></div>
      <div class="kpis"><div class="kpi"><b class="k-cph">–</b><span>Credits / h</span></div><div class="kpi"><b class="k-alarm">0</b><span>Alarmiert</span></div><div class="kpi"><b class="k-bal">–</b><span>Kontostand</span></div></div>
      <div class="chart"><div class="cap"><span>Verdienst 24 h</span><span class="k-counts"></span></div><svg viewBox="0 0 300 46" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#818cf8" stop-opacity=".45"/><stop offset="1" stop-color="#818cf8" stop-opacity="0"/></linearGradient></defs><path class="area" fill="url(#g)"/><path class="line" fill="none" stroke="#a5b4fc" stroke-width="1.6" stroke-linejoin="round"/></svg></div>
      <div class="status2"></div>
      <div class="altbox" style="margin:6px 0"><div class="row" style="gap:6px"><button class="btn ghost alt-list" style="flex:1" title="Freigegebene Verbandseinsätze mit abgelaufener Endzeit (eigene + mit Beteiligung)">🕰 Alteinsätze <b class="alt-n">0</b></button><button class="btn ghost alt-mode" title="AN: der Bot bedient NUR die Alteinsätze (Fehlendes, inkl. ELW) – fertige verschwinden aus der Liste">Modus aus</button></div><div class="alt-l" hidden></div></div>
      <div class="done"></div>
      <div class="done-list" hidden></div>
      <h4>Engpässe <a class="eng-reset">zurücksetzen</a></h4>
      <div class="eng"></div>
    </div>
    <div class="pane" data-p="eins" hidden><div class="set report eins"><div class="done done2"></div><div class="done-list done-list2" hidden></div><div class="einslist"></div></div></div>
    <div class="pane" data-p="alm" hidden><div class="row" style="margin-bottom:6px;align-items:center"><button class="btn ghost alm-r" style="flex:1">⟳ Aktualisieren</button><label class="hint" style="margin-left:8px;white-space:nowrap"><input type="checkbox" class="alm-f"> nur mit Fehlendem</label></div><div class="almsum hint"></div><div class="almlist"></div></div>
    <div class="pane" data-p="pers" hidden><div class="set bau perslist"></div></div>
    <div class="pane" data-p="kauf" hidden><div class="subnav"><button data-s="k" class="on">Käufe</button><button data-s="b">Bau &amp; Schule</button><button data-s="u">Freischalten</button><button data-s="p">Stellplätze</button><button data-s="n">Umbenennen</button></div>
      <div class="sub" data-s="k"><div class="set kauf bau"></div></div>
      <div class="sub" data-s="b" hidden><div class="set bau bau2"></div></div>
      <div class="sub" data-s="u" hidden><div class="set report unl"></div></div>
      <div class="sub" data-s="p" hidden><div class="set report slots"></div></div>
      <div class="sub" data-s="n" hidden><div class="set bau ren"></div></div></div>
    <div class="pane" data-p="ana" hidden><div class="subnav"><button data-s="r" class="on">Bericht</button><button data-s="a">Auswertung</button><button data-s="v">Verband</button><button data-s="g">Gegenden</button><button data-s="h">Kliniken</button><button data-s="l">Bereitschaft</button></div>
      <div class="sub" data-s="r"><div class="set report repmain"></div></div>
      <div class="sub" data-s="g" hidden><div class="set bau anag"></div></div>
      <div class="sub" data-s="h" hidden><div class="set bau anah"></div></div>
      <div class="sub" data-s="l" hidden><div class="set bau anal"></div></div>
      <div class="sub" data-s="a" hidden><div class="set report ana"></div></div>
      <div class="sub" data-s="v" hidden><div class="set report anav"></div></div></div>
    <div class="pane" data-p="log" hidden><div class="logbar"><a data-f="all" class="on">Alle</a><a data-f="imp">Wichtiges</a><a data-f="alarm">Alarm</a><a data-f="fr">Verband</a><a data-f="buy">Kauf</a><a data-f="warn">Warnung</a><a data-f="err">Fehler</a><input class="logq" type="text" placeholder="Suche …"><a class="diag">🩺 Diagnose</a></div><div class="log" data-f="all"></div><div class="row" style="margin-top:8px"><button class="btn ghost clear" style="flex:1">Protokoll leeren</button></div></div>
    <div class="pane" data-p="set" hidden><div class="row" style="margin-bottom:6px"><button class="btn ghost s-exp" style="flex:1">📤 Einstellungen exportieren</button><button class="btn ghost s-imp" style="flex:1">📥 importieren</button></div><input class="setq" type="text" placeholder="Einstellung suchen …"><div class="set setmain"></div></div>
    <div class="pane" data-p="rb" hidden><div class="rbset">
      <div class="banner" hidden></div>
      <div class="rbfields"></div>
      <h4>Bundesländer <span class="hint">Reihenfolge mit ↑ ↓</span></h4>
      <div class="lands"></div>
      <h4>Bau-Protokoll <a class="rb-clearlog">leeren</a></h4>
      <div class="rblog"></div>
    </div></div>
  </div>
</div>
<div class="mini"><div class="logo">🚒</div><span class="mini-txt">LSS-Survivor <span style="font-size:9px;opacity:.6">v${(typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '3.0.9'}</span></span><span class="dot"></span></div>`;
    root.appendChild(wrap);
    // Fenster nie außerhalb des Bildschirms (Touch-Verschieben, Drehen, kleineres Display)
    const fitScreen = () => { try { const r = wrap.getBoundingClientRect(); const W = window.innerWidth, H = window.innerHeight; if (!r.width || r.right < 60 || r.bottom < 40 || r.left > W - 60 || r.top > H - 40) { const d = { right: 18, bottom: 18 }; place(d); lsSet('lssbot_pos', d); } } catch (e) {} };
    setTimeout(fitScreen, 300); setTimeout(fitScreen, 2000);
    // Andocken: blendet das Design-Skript „LSS Modern“ die Karte aus (Klasse lssmod-nomap), sitzt das Bot-Fenster fest an ihrer Stelle
    let dockWas = false;
    const dockTick = () => {
      try {
        const mo = document.getElementById('map'); // Karte ist nur unsichtbar – ihr Platz ist genau die Kachel
        const on = document.documentElement.classList.contains('lssmod-nomap') && mo && mo.offsetParent !== null && mo.getBoundingClientRect().width > 300;
        if (!on) { if (dockWas) { dockWas = false; wrap.classList.remove('dock'); wrap.style.zIndex = ''; wrap.classList.toggle('wide', !!lsGet('lssbot_wide', false)); place(lsGet('lssbot_pos', { right: 18, bottom: 18 })); fitScreen(); } return; }
        const r = mo.getBoundingClientRect(); const sw = S.swAdmin ? 370 : 0; // Sprechwunsch-Fenster rechts daneben (360 + 10 Abstand wie zwischen den Kacheln)
        dockWas = true; wrap.classList.add('dock', 'wide'); wrap.style.zIndex = '5';
        // exakt auf die Kachel (Bruchteile von Pixeln nicht runden, sonst sitzt es 0,3 px versetzt)
        wrap.style.right = wrap.style.bottom = ''; wrap.style.left = r.left + 'px'; wrap.style.top = r.top + 'px';
        wrap.style.setProperty('--dw', Math.max(380, r.width - sw) + 'px');
        wrap.style.setProperty('--dh', Math.max(300, r.height) + 'px');
      } catch (e) {}
    };
    ui.isDocked = () => dockWas;
    setInterval(dockTick, 1000); window.addEventListener('resize', dockTick);
    window.addEventListener('resize', () => setTimeout(fitScreen, 300));
    window.addEventListener('orientationchange', () => setTimeout(fitScreen, 500));
    const $ = (s) => wrap.querySelector(s);
    Object.assign(ui, { wrap, log: $('.log'), last: $('.last'), sub: $('.sub'), pill: $('.pill'), startBtn: $('.start'), verbandBtn: $('.verband'),
      dots: wrap.querySelectorAll('.dot'), miniTxt: $('.mini-txt'), cph: $('.k-cph'), alarms: $('.k-alarm'), bal: $('.k-bal'), counts: $('.k-counts'),
      area: $('.area'), line: $('.line'), eng: $('.eng'), done: $('.done:not(.done2)'), doneList: $('.done-list:not(.done-list2)'), done2: $('.done2'), doneList2: $('.done-list2'), status2: $('.status2') });
    ui.done.onclick = (ev) => { const k = ev.target.closest('[data-k]'); if (!k) return; ui.doneOpen = ui.doneOpen === k.dataset.k ? '' : k.dataset.k; renderDone(); };
    ui.done2.onclick = (ev) => { const k = ev.target.closest('[data-k]'); if (!k) return; ui.doneOpen2 = ui.doneOpen2 === k.dataset.k ? '' : k.dataset.k; renderDone(); };

    wrap.querySelectorAll('.tab').forEach((t) => (t.onclick = () => {
      wrap.querySelectorAll('.tab').forEach((x) => x.classList.toggle('on', x === t));
      wrap.querySelectorAll('.pane').forEach((p) => (p.hidden = p.dataset.p !== t.dataset.t));
      if (t.dataset.t === 'log') ui.log.scrollTop = ui.log.scrollHeight;
      if (t.dataset.t === 'kauf') { renderKauf(); renderAnalyse(); if (!wrap.querySelector('[data-p="kauf"] .sub[data-s="b"]').hidden) loadBau(false); }
      if (t.dataset.t === 'ana') { renderReport(); renderAnalyse(); loadVerbandInfo().then(renderAnalyse).catch(() => {}); }
      if (t.dataset.t === 'eins') { renderDone(); renderAnalyse(); }
      if (t.dataset.t === 'alm') renderAlm(true);
      if (t.dataset.t === 'pers') loadPers(false);
    }));
    // Unter-Reiter (Einkauf, Analyse)
    wrap.querySelectorAll('.subnav').forEach((nav) => nav.querySelectorAll('button').forEach((b) => { b.onclick = () => {
      nav.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
      nav.parentElement.querySelectorAll('.sub').forEach((x) => { x.hidden = x.dataset.s !== b.dataset.s; });
      if (b.dataset.s === 'b') loadBau(false); else if (b.dataset.s === 'k') renderKauf(); else if (b.dataset.s === 'r') renderReport(); else if (b.dataset.s === 'g') renderGegend(); else if (b.dataset.s === 'h') renderKliniken(); else if (b.dataset.s === 'l') renderBereit(); else if (b.dataset.s === 'n') renderRen(); else renderAnalyse();
      if (b.dataset.s === 'v') loadVerbandInfo().then(renderAnalyse).catch(() => {});
    }; }));
    // Breiter Modus
    const wideSet = (on) => { wrap.classList.toggle('wide', on); lsSet('lssbot_wide', on); };
    wideSet(!!lsGet('lssbot_wide', false));
    $('.wide-btn').onclick = (e) => { e.stopPropagation(); wideSet(!wrap.classList.contains('wide')); };
    // Protokoll-Filter
    const logEl = $('.log'), logQ = $('.logq');
    wrap.querySelector('.logbar a.diag').onclick = (ev) => { ev.stopPropagation(); showDiagnose(); };
    wrap.querySelector('.alm-r').onclick = (ev) => { ev.stopPropagation(); renderAlm(true); };
    wrap.querySelector('.alm-f').onchange = () => renderAlm(false);
    wrap.querySelector('.s-exp').onclick = (ev) => { ev.stopPropagation(); showSettingsIO(false); };
    wrap.querySelector('.s-imp').onclick = (ev) => { ev.stopPropagation(); showSettingsIO(true); };
    wrap.querySelectorAll('.logbar a[data-f]').forEach((a) => { a.onclick = () => { wrap.querySelectorAll('.logbar a[data-f]').forEach((x) => x.classList.toggle('on', x === a)); logEl.dataset.f = a.dataset.f; logEl.scrollTop = logEl.scrollHeight; }; });
    logQ.oninput = () => { const q = logQ.value.trim().toLowerCase(); logEl.querySelectorAll('.l').forEach((r) => { r.classList.toggle('q-hide', !!q && !r.textContent.toLowerCase().includes(q)); }); };
    ui.startBtn.onclick = () => (running ? stop() : start(false));
    // Tastenkürzel: Alt+Shift+S Start/Stopp, Alt+Shift+M Fenster ein-/ausklappen, Alt+Shift+A Analyse
    document.addEventListener('keydown', (e) => {
      if (!e.altKey || !e.shiftKey) return; const tg = e.target; if (tg && /INPUT|TEXTAREA|SELECT/.test(tg.tagName)) return;
      const k = (e.code || '').replace('Key', '');
      if (k === 'S') { e.preventDefault(); running ? stop() : start(false); }
      else if (k === 'M') { e.preventDefault(); const c = !wrap.classList.contains('collapsed'); wrap.classList.toggle('collapsed', c); lsSet('lssbot_collapsed', c); }
      else if (k === 'A') { e.preventDefault(); wrap.classList.remove('collapsed'); const t = wrap.querySelector('.tab[data-t="ana"]'); if (t) t.click(); }
      else if (k === 'W') { e.preventDefault(); const on = !wrap.classList.contains('wide'); wrap.classList.toggle('wide', on); lsSet('lssbot_wide', on); }
    });
    const nb = $('.nacht'); const nUpd = () => { nb.classList.toggle('on', !!S.nachtModus); nb.title = S.nachtModus ? `Nachtmodus an (${S.nachtVon}–${S.nachtBis} Uhr)` : 'Nachtmodus aus'; nb.textContent = S.nachtModus ? '🌙 an' : '🌙'; };
    nb.onclick = () => { S.nachtModus = !S.nachtModus; save(); log('Nachtmodus: ' + (S.nachtModus ? `an (${S.nachtVon}–${S.nachtBis} Uhr)` : 'aus'), 'ok'); nUpd(); syncFields(); }; nUpd();
    ui.verbandBtn.onclick = () => { S.verbandFR = !S.verbandFR; save(); log('Verband (First Responder): ' + (S.verbandFR ? 'an' : 'aus'), 'fr'); updateUI(); syncFields(); };
    $('.clear').onclick = () => { ui.log.innerHTML = ''; };
    ui.altBox = $('.altbox');
    $('.alt-list').onclick = () => { const l = ui.altBox.querySelector('.alt-l'); l.hidden = !l.hidden; renderAlt(); };
    $('.alt-mode').onclick = () => { S.altModus = !S.altModus; save(); lastAlt = 0; log('Alteinsatz-Modus: ' + (S.altModus ? `AN – nur noch ${Object.keys(ALT).length} Alteinsätze werden bedient` : 'aus – normaler Betrieb'), 'ok'); if (S.altModus) altHad = Object.keys(ALT).length > 0; renderAlt(); syncFields(); };
    renderAlt();
    $('.eng-reset').onclick = () => { [ENG, ENGC, ENGPOS, ENGPTS].forEach((o) => Object.keys(o).forEach((k) => delete o[k])); saveEng(); renderEng(); };
    $('.min').onclick = (e) => { e.stopPropagation(); wrap.classList.add('collapsed'); lsSet('lssbot_collapsed', true); };
    $('.mini').onclick = () => { if (dragMoved) return; wrap.classList.remove('collapsed'); lsSet('lssbot_collapsed', false); };

    // Verschieben (Kopfzeile oder Mini-Pille)
    let drag = null, dragMoved = false;
    const onDown = (e) => { if (e.target.closest('button')) return; const r = wrap.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top }; dragMoved = false; e.preventDefault(); };
    $('.head').addEventListener('mousedown', onDown); $('.mini').addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', (e) => {
      if (!drag) return; dragMoved = true;
      const x = Math.max(4, Math.min(window.innerWidth - 60, e.clientX - drag.dx)), y = Math.max(4, Math.min(window.innerHeight - 40, e.clientY - drag.dy));
      place({ left: x, top: y });
    });
    window.addEventListener('mouseup', () => {
      if (!drag) return; drag = null;
      if (dragMoved) { const r = wrap.getBoundingClientRect(); if (!wrap.classList.contains('dock')) lsSet('lssbot_pos', { left: Math.round(r.left), top: Math.round(r.top) }); setTimeout(() => (dragMoved = false), 0); }
    });

    // Einstellungen
    const set = $('.setmain');
    ui.inputs = {};
    const makeField = ([k, label, type, hint]) => {
        const f = el('div', 'field' + (type === 'area' ? ' col' : ''));
        const lab = el('div', 'lab'); const b = el('b'); b.textContent = label; lab.appendChild(b);
        if (hint) { const i = el('i'); i.textContent = hint; lab.appendChild(i); }
        f.appendChild(lab);
        let input;
        if (type === 'bool') { const sw = el('label', 'sw'); input = document.createElement('input'); input.type = 'checkbox'; sw.append(input, el('span')); f.appendChild(sw); }
        else if (type === 'area') { input = document.createElement('textarea'); f.appendChild(input); }
        else if (type === 'sel') { input = document.createElement('select'); (SEL_OPTS[k] || []).forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; input.appendChild(o); }); f.appendChild(input); }
        else { input = document.createElement('input'); input.type = type === 'num' ? 'number' : 'text'; f.appendChild(input); }
        input.onchange = () => {
          S[k] = type === 'bool' ? input.checked : type === 'num' ? Number(input.value) : input.value;
          if (k === 'bonusTage' || k === 'bonusBis') S.bonusSeit = Date.now();
          if (k === 'profil') { const ch = applyProfile(S.profil); log(`Profil „${(SEL_OPTS.profil.find((o) => o[0] === S.profil) || [, S.profil])[1]}“ gesetzt${ch.length ? ' – geändert: ' + ch.join(', ') : ''}`, 'ok'); }
          if (k === 'spielgebiet') { S.spielgebiet = gebiet().join(','); }
          if ((type === 'text' || type === 'area') && (k === 'vorlagen' || k === 'maxEntfernungTyp' || k === 'eigeneBegriffe') && json(S[k], null) === null) log(`„${label}“: ungültiges JSON`, 'err');
          save(); try { syncFields(); } catch (e) {} if (k === 'eigeneBegriffe') lastData = 0; if (k === 'maxEntfernungTyp') rebuildTypeLimits(); if (/^rb|^realbau/.test(k)) { lastRb = 0; renderRealbau(); } updateUI();
        };
        ui.inputs[k] = [input, type, f];
        return f;
    };
    const FD = {}; SECTIONS.forEach(([, fs]) => fs.forEach((fd) => { FD[fd[0]] = fd; }));
    const GROUPS = [
      ['⭐ Wichtigste', ['profil', 'spielgebiet', 'alarmieren', 'einKlickAlarm', 'verbandFR', 'verbandTeilen', 'nachtModus', 'kaufVorschau', 'engpassKauf', 'umziehen', 'testmodus']],
      ['🚒 Alarmierung', ['nurKomplett', 'lukrativZuerst', 'maxEntfernungKm', 'nachladen', 'nachladenMaxKm', 'nefAb', 'rthAb', 'optionaleAb', 'abziehen', 'abziehenMin', 'swVorlaufS', 'swFrueh', 'swPufferMin', 'swMaxVorlaufMin', 'swFehltMeldung', 'transporte', 'khFachabteilung', 'gefangeneEntlassen', 'status6Zurueck', 'ignorierteFahrzeuge', 'ignorierteEinsatztypen', 'eigeneBegriffe']],
      ['🤝 Verband & Freigaben', ['bonusTage', 'bonusBis', 'teilenMinCredits', 'teilenNachMin', 'teilenEigeneFzg', 'teilenMaxProStd', 'teilenAuffuellenMin', 'teilenSW', 'swAdmin', 'swAnzeige', 'swRueckmeldung', 'verbandMinCredits', 'frMaxKm', 'frTypen', 'frAlleTypen', 'lueckenFueller', 'lueckeMax', 'verbandPumpen', 'lehrgangTeilen']],
      ['🛒 Einkauf & Ausbau', ['creditReserve', 'kaufMaxTag', 'kaufAutoBis', 'bauAutoBis', 'kaufMaxKm', 'engpassSchwelle', 'engpassResetStart', 'engpassAusbau', 'engpassNeubau', 'erweiterungenAktivieren', 'wacheAusbauen', 'ausbau', 'fahrzeugkauf', 'vorlagen', 'maxKaeufeProDurchlauf', 'ungenutztTage', 'umzugMax', 'anhaengerKoppeln']],
      ['👥 Personal & Schulen', ['autoWerben', 'sollAnheben', 'personalAusgleich', 'ausgleichMax', 'fertigMeldungen', 'creditsSchutz', 'eventModus', 'segElwAb', 'segElwKm', 'autoZuweisung', 'besatzungTauschen', 'sparBesatzung', 'umsetzen', 'autoAusbildung', 'volleKlassen', 'klassenraeume', 'verbandLehrgaenge', 'verbandLehrgangMaxCr', 'verbandMaxProLehrgang']],
      ['📊 Wächter & Bericht', ['berichtUhr', 'regelWaechter', 'regelVerband', 'wacheWidget', 'schnellAntworten', 'benachrichtigen', 'notifyMinCredits', 'belohnungen']],
      ['🌙 Nacht & Tempo', ['nachtVon', 'nachtBis', 'altAufraeumen', 'altAufraeumenKm', 'tempoAnpassen', 'pauseLeerlaufS', 'anfragePauseMs', 'autostart']],
      ['📱 Telegram & Push', ['pushTelegramToken', 'pushTelegramChat', 'tgBefehle', 'tgKaufKnoepfe', 'pushHilfe', 'pushWarnungen', 'pushWarteAb', 'pushRuhe', 'pushDiscord']],
    ];
    const used = new Set(GROUPS.flatMap(([, ks]) => ks));
    const rest = Object.keys(FD).filter((k) => !used.has(k)); if (rest.length) GROUPS.push(['⚙︎ Sonstiges', rest]);
    const openG = lsGet('lssbot_grp_open', { '⭐ Wichtigste': true });
    ui.groups = [];
    const mkGroup = (title, nodes) => {
      const det = document.createElement('details'); det.className = 'grp'; if (openG[title]) det.open = true;
      const sm = document.createElement('summary'); sm.innerHTML = `<span>${title}</span><i class="chg-n"></i>`; det.appendChild(sm);
      const box = el('div', 'grp-body'); nodes.forEach((n) => box.appendChild(n)); det.appendChild(box);
      det.addEventListener('toggle', () => { openG[title] = det.open; lsSet('lssbot_grp_open', openG); });
      set.appendChild(det); ui.groups.push(det); return det;
    };
    GROUPS.forEach(([title, ks]) => mkGroup(title, ks.filter((k) => FD[k]).map((k) => makeField(FD[k]))));
    // Realbau als eigene Gruppe (inkl. Länderliste und Bau-Protokoll)
    mkGroup('🏗 Realbau', [$('.rbset')]);
    // Suche
    const setQ = $('.setq');
    setQ.oninput = () => {
      const q = setQ.value.trim().toLowerCase();
      ui.groups.forEach((g) => {
        let hit = 0;
        g.querySelectorAll('.field').forEach((f) => { const m = !q || f.textContent.toLowerCase().includes(q); f.hidden = !m; if (m) hit++; });
        g.hidden = !!q && !hit && !g.querySelector('summary').textContent.toLowerCase().includes(q);
        if (q) g.open = hit > 0; else g.open = !!openG[g.querySelector('summary span').textContent];
      });
    };
    const rbf = $('.rbfields');
    [
      ['realbauAktiv', 'Realbau aktiv', 'bool', 'Baut fehlende echte Wachen nach'],
      ['rbFw', 'Feuerwachen', 'bool'], ['rbRw', 'Rettungswachen', 'bool'], ['rbPol', 'Polizeiwachen', 'bool'], ['rbKh', 'Krankenhäuser', 'bool'], ['rbThw', 'THW-Ortsverbände', 'bool'], ['rbRth', 'Rettungshubschrauber-Stationen', 'bool'], ['rbWr', 'Wasserrettung (DLRG/Wasserwacht)', 'bool'],

      ['aufbauModus', 'Aufbau-Modus (neues Konto)', 'bool', 'Feuer-, Rettungs- und Polizeiwachen abwechselnd bauen; nach jedem Block erst Fahrzeuge kaufen'],
      ['aufbauBlock', 'Wachen je Block', 'num', 'pro Art, z. B. 5 = 5 Feuer-, 5 Rettungs-, 5 Polizeiwachen'],
      ['aufbauMaxWarteStd', 'Höchstens warten (Std.)', 'num', 'dann trotzdem weiterbauen, falls Fahrzeuge fehlen'],
      ['rbLeitstellen', 'Leitstelle pro Bundesland bauen', 'bool', 'falls es noch keine „Leitstelle <Land>“ gibt'],
      ['rbLsZuordnen', 'Wachen der Landes-Leitstelle zuordnen', 'bool', 'neue und vorhandene Wachen im Land'],
      ['rbRadius', 'Abgleich-Radius', 'num', 'Meter – vorhandene Wache in der Nähe = überspringen'],
      ['rbReserve', 'Credit-Reserve Realbau', 'num', 'Nach dem Bau muss mindestens so viel übrig sein'],
      ['rbPauseS', 'Pause zwischen Bauten', 'num', 'Sekunden'],
    ].forEach((fd) => rbf.appendChild(makeField(fd)));
    ui.lands = $('.lands'); ui.rblog = $('.rblog'); ui.banner = $('.banner'); ui.report = $('.repmain'); ui.ana = $('.ana'); ui.anaV = $('.anav'); ui.unl = $('.unl'); ui.slotsEl = $('.slots'); ui.einsList = $('.einslist'); ui.bau = $('.bau2'); ui.kauf = $('.kauf');
    $('.rb-clearlog').onclick = () => { rbLog.length = 0; saveRb(); renderRealbau(); };
    syncFields();
    logLines.forEach((l) => ui.log.appendChild(logRow(l)));
    renderStats(); renderEng(); renderRealbau(); renderReport(); updateUI();
  }
  // ------------------------------------------------------------ Ausbau- und Schul-Übersicht (laufende Erweiterungen, Lehrgänge)
  let bauData = null, schData = null, bauAt = 0, bauView = 'zeit', bauMode = 'erw', bauBusy = false;
  const SCHOOL_TYPES = new Set([1, 3, 8, 10, 27]);
  const parseT = (x) => { if (!x) return 0; let t = new Date(x).getTime(); if (!t) t = new Date(String(x).replace(' ', 'T').replace(/ ([+-]\d\d)(\d\d)$/, '$1:$2')).getTime(); return t || 0; };
  async function loadBau(force) {
    if (!ui.bau) return;
    if (bauBusy) return;
    if (!force && bauData && Date.now() - bauAt < 180e3) { renderBau(); return; }
    bauBusy = true;
    if (!bauData) ui.bau.innerHTML = '<div class="empty">Lade Gebäude …</div>';
    try {
      const [b, sj] = await Promise.all([getJSON('/api/buildings'), getJSON('/api/schoolings').catch(() => null)]);
      const list = [], names = new Map(), schools = [];
      (b || []).forEach((x) => {
        names.set(x.id, x.caption || '?');
        (x.extensions || []).forEach((e) => {
          if (e.available || !e.available_at) return;
          const t = parseT(e.available_at); if (!t) return;
          list.push({ bid: x.id, bname: x.caption || '?', ext: e.caption || 'Erweiterung', t });
        });
        if (SCHOOL_TYPES.has(+x.building_type)) {
          const kr = (x.extensions || []).filter((e) => /Klassenraum/i.test(e.caption || ''));
          schools.push({ bid: x.id, name: x.caption || '?', rooms: 1 + kr.filter((e) => e.available).length, roomsBau: kr.filter((e) => !e.available).length });
        }
      });
      list.sort((x, y) => x.t - y.t);
      const runs = ((sj && sj.result) || []).filter((r) => r.running !== false).map((r) => ({ id: r.id, bid: r.building_id, bname: names.get(r.building_id) || 'Verband', title: r.education_title || 'Lehrgang', open: +r.open_spaces || 0, t: parseT(r.finish_time) })).filter((r) => r.t);
      runs.sort((x, y) => x.t - y.t);
      bauData = list; schData = { runs, schools, ok: !!sj }; bauAt = Date.now();
    } catch (e) { if (!bauData) ui.bau.innerHTML = '<div class="empty">Gebäude konnten nicht geladen werden.</div>'; }
    bauBusy = false;
    renderBau();
  }
  const bauLeft = (t) => {
    const m = Math.max(0, Math.round((t - Date.now()) / 60e3));
    if (m <= 0) return 'gleich fertig';
    if (m < 60) return `noch ${m} Min.`;
    if (m < 1440) return `noch ${Math.floor(m / 60)} Std. ${m % 60} Min.`;
    return `noch ${Math.floor(m / 1440)} T. ${Math.floor((m % 1440) / 60)} Std.`;
  };
  const bauWhen = (t) => new Date(t).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const escH = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const kpi3 = (a, b, c) => '<div class="kpis">' + [a, b, c].map(([v, l]) => `<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join('') + '</div>';
  function renderBau() {
    if (!ui.bau || !bauData) return;
    const now = Date.now(), soon = (t) => (t - now < 864e5 ? ' soon' : '');
    let h = `<div class="bt"><button data-m="erw" class="${bauMode === 'erw' ? 'on' : ''}">🏗 Erweiterungen</button><button data-m="schule" class="${bauMode === 'schule' ? 'on' : ''}">🎓 Schulen</button></div>`;
    const sub = (a, b) => `<div class="bt"><button data-v="zeit" class="${bauView === 'zeit' ? 'on' : ''}">Nach Zeit</button><button data-v="art" class="${bauView === 'art' ? 'on' : ''}">${b}</button><button data-v="neu">↻ Neu laden</button></div>`;
    if (bauMode === 'schule') {
      const S2 = schData || { runs: [], schools: [] };
      const R = S2.runs.filter((x) => x.t > now - 60e3);
      const rooms = S2.schools.reduce((n, x) => n + x.rooms, 0);
      const busy = new Map(); R.forEach((r) => busy.set(r.bid, (busy.get(r.bid) || 0) + 1));
      const free = S2.schools.reduce((n, x) => n + Math.max(0, x.rooms - (busy.get(x.bid) || 0)), 0);
      const plaetze = R.reduce((n, r) => n + r.open, 0);
      h += kpi3([fmt(R.length), 'Lehrgänge laufen'], [`${fmt(free)}/${fmt(rooms)}`, 'Klassenräume frei'], [fmt(plaetze), 'Plätze noch frei']);
      h += sub('', 'Nach Schule');
      if (!S2.ok) h += '<div class="empty">Lehrgänge konnten nicht geladen werden.</div>';
      else if (!R.length && bauView === 'zeit') h += '<div class="empty">Gerade läuft kein Lehrgang.</div>';
      else if (bauView === 'art') {
        h += S2.schools.slice().sort((x, y) => x.name.localeCompare(y.name, 'de')).map((x) => {
          const rs = R.filter((r) => r.bid === x.bid), n = rs.length;
          const st = `${n}/${x.rooms} belegt${x.roomsBau ? ` · ${x.roomsBau} Raum im Bau` : ''}`;
          const lines = rs.map((r) => `${escH(r.title)} – ${bauLeft(r.t).replace('noch ', '')}${r.open ? ` (${r.open} frei)` : ''}`).join('<br>');
          return `<div class="bx" data-bid="${x.bid}"><b>${escH(x.name)}</b><span class="r${n < x.rooms ? ' warn' : ''}">${st}</span><em style="grid-column:1/3;white-space:normal">${lines || 'kein Lehrgang – Klassenraum frei'}</em></div>`;
        }).join('');
      } else {
        h += R.map((r) => `<div class="bx" data-bid="${r.bid}"><b>${escH(r.title)}</b><span class="r${soon(r.t)}">${bauLeft(r.t)}</span><em>${escH(r.bname)}${r.open ? ` · ${r.open} Plätze frei` : ''}</em><em>${bauWhen(r.t)}</em></div>`).join('');
      }
      h += `<div class="day-sum">Stand ${new Date(bauAt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} · Sofort fertigstellen kostet im Spiel 6 Coins je Lehrgang</div>`;
    } else {
      const L = bauData.filter((x) => x.t > now - 60e3);
      const d24 = L.filter((x) => x.t - now < 864e5).length, d3 = L.filter((x) => x.t - now < 3 * 864e5).length;
      h += kpi3([fmt(L.length), 'im Bau'], [fmt(d24), 'in 24 Std.'], [fmt(d3), 'in 3 Tagen']);
      h += sub('', 'Nach Art');
      if (!L.length) h += '<div class="empty">Gerade ist keine Erweiterung im Bau.</div>';
      else if (bauView === 'art') {
        const g = {};
        L.forEach((x) => { const o = (g[x.ext] = g[x.ext] || { n: 0, a: x.t, z: x.t }); o.n++; o.a = Math.min(o.a, x.t); o.z = Math.max(o.z, x.t); });
        h += Object.entries(g).sort((x, y) => x[1].a - y[1].a).map(([k, o]) => `<div class="bx"><b>${o.n}× ${escH(k)}</b><span class="r${soon(o.a)}">${bauLeft(o.a)}</span><em style="grid-column:1/3">${o.n > 1 ? 'erste ' + bauWhen(o.a) + ' · letzte ' + bauWhen(o.z) : 'fertig ' + bauWhen(o.a)}</em></div>`).join('');
      } else {
        h += L.map((x) => `<div class="bx" data-bid="${x.bid}"><b>${escH(x.ext)}</b><span class="r${soon(x.t)}">${bauLeft(x.t)}</span><em>${escH(x.bname)}</em><em>${bauWhen(x.t)}</em></div>`).join('');
      }
      h += `<div class="day-sum">Stand ${new Date(bauAt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} · Sofort fertigstellen kostet im Spiel 10 Coins je Erweiterung</div>`;
    }
    const sc = ui.bau.scrollTop;
    ui.bau.innerHTML = h; ui.bau.scrollTop = sc;
    ui.bau.querySelectorAll('.bt button').forEach((btn) => { btn.onclick = () => { if (btn.dataset.m) { if (bauMode !== btn.dataset.m) { bauMode = btn.dataset.m; ui.bau.scrollTop = 0; } renderBau(); } else if (btn.dataset.v === 'neu') loadBau(true); else { bauView = btn.dataset.v; renderBau(); } }; });
    ui.bau.querySelectorAll('.bx[data-bid]').forEach((a) => { a.onclick = () => { try { UW.lightboxOpen('/buildings/' + a.dataset.bid); } catch (e) { window.open('/buildings/' + a.dataset.bid, '_blank'); } }; });
  }
  setInterval(() => { try { if (ui.bau && ui.bau.offsetParent !== null && !document.hidden) { if (Date.now() - bauAt > 300e3) loadBau(true); else renderBau(); } } catch (e) {} }, 30e3);
  let kaufView = 'vorschau', allArmed = 0;
  // Vorschau-Eintrag freigeben (wirklich kaufen/bauen) oder ablehnen
  async function approveEntry(x) {
    if (!x || x.busy) return false; x.busy = true; renderKauf();
    let ok = false, why = '';
    try {
      const cr = +(await getJSON('/api/credits')).credits_user_current;
      if (cr - (+x.preis || 0) < (+S.creditReserve || 0)) why = `zu wenig Credits (Reserve ${fmt(S.creditReserve)})`;
      else if (x.kind === 'fzg') {
        const b = await getJSON('/api/buildings/' + x.bid);
        if (!(await buyableTypes(x.bid)).has(+x.vt)) why = 'gerade nicht kaufbar (Stellplatz, Personal oder Ausbildung)';
        else ok = !!(await buyVehicle(b, +x.vt, `Freigabe: ${x.grund || ''}`, { km: x.km, fehlt: x.fehlt, entgangen: x.entgangen }, true));
      } else if (x.kind === 'erw') {
        const d = P(await getText('/buildings/' + x.bid));
        const a = [...d.querySelectorAll('a[href*="/extension/credits/"]')].find((y) => +((y.getAttribute('href').match(/extension\/credits\/(\d+)/) || [])[1]) === +x.idx && !y.classList.contains('disabled') && !y.hasAttribute('disabled'));
        if (!a) why = 'Erweiterung gerade nicht baubar';
        else {
          log(`Freigabe: baue ${x.typ.replace('🏗 ', '')} an ${x.wache} (${fmt(x.preis)} Cr)${S.testmodus ? ' (Test)' : ''}`, 'buy');
          ok = await post(a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), [['_method', 'post'], ['authenticity_token', csrf()]]);
          if (ok && !S.testmodus && x.vt) addChain({ id: x.bid, caption: x.wache }, +x.vt, (x.keys || [])[0], x.ext || x.typ.replace('🏗 ', ''), x.grund);
          if (ok && !S.testmodus) { rep('bauten'); rep('kaufCredits', +x.preis || 0); kaufHeute(); kaufTag.sum += +x.preis || 0; lsSet('lssbot_kauftag', kaufTag); kaufRec(KAUF, 'lssbot_kaeufe', Object.assign({}, x, { t: Date.now(), busy: undefined })); }
        }
      } else if (x.kind === 'stufe') {
        delete expanded[x.bid];
        ok = await expandBuilding({ id: x.bid, caption: x.wache }, { budget: 9e15, n: 0 }, { cap: () => true, meta: { km: x.km, fehlt: x.fehlt, entgangen: x.entgangen, grund: x.grund } });
        if (!ok) why = 'Ausbau gerade nicht möglich';
        else if (x.vt && !S.testmodus) { // Kette: gleich das Fahrzeug hinterher
          await sleep(1500);
          const b = await getJSON('/api/buildings/' + x.bid);
          if (!((await buyableTypes(x.bid)).has(+x.vt) && await buyVehicle(b, +x.vt, `Freigabe: ${x.grund || ''} (nach Ausbau)`, { km: x.km, fehlt: x.fehlt, entgangen: x.entgangen }, true))) addChain(b, +x.vt, (x.keys || [])[0], '', x.grund);
        }
      } else if (x.kind === 'neu' && x.bt != null && x.lat != null) { // Engpass-Neubau aus der Vorschau
        const form = await rbPrices(); const pr = form.prices[+x.bt];
        const there = (await getJSON('/api/buildings')).find((b) => b.building_type === +x.bt && haversine(b.latitude, b.longitude, +x.lat, +x.lon) < 300);
        if (there) { ok = true; log(`Freigabe: „${there.caption}“ steht dort schon – Vorschlag erledigt, nicht noch einmal gebaut`, 'info'); }
        else if (!pr || !pr.price) why = 'Gebäudeart gerade nicht baubar';
        else if (cr - pr.price < (+S.creditReserve || 0)) why = `zu wenig Credits (Reserve ${fmt(S.creditReserve)})`;
        else {
          log(`Freigabe: baue neues Gebäude „${x.name}“ (${fmt(pr.price)} Cr)${S.testmodus ? ' (Test)' : ''}`, 'buy');
          ok = S.testmodus ? true : !!(await rbBuild(+x.bt, +x.lat, +x.lon, x.name, x.ls || null, form));
          if (ok && !S.testmodus) { rep('bauten'); rep('kaufCredits', pr.price); kaufHeute(); kaufTag.sum += pr.price; lsSet('lssbot_kauftag', kaufTag); kaufRec(KAUF, 'lssbot_kaeufe', { typ: '🏗 Neues Gebäude: ' + x.name, wache: x.name, bid: 0, preis: pr.price, bau: true, grund: x.grund, entgangen: x.entgangen }); notify('🏗️ Engpass-Neubau', `${x.name} für ${x.grund || ''}`); }
          if (!ok) why = 'Neubau fehlgeschlagen';
        }
      } else if (x.kind === 'neu') why = 'alter Eintrag ohne Standort – bitte ablehnen, er wird neu vorgeschlagen';
      else why = 'das muss von Hand gemacht werden';
    } catch (e) { why = e.message; }
    x.busy = false;
    if (ok) { const i = VORSCHAU.indexOf(x); if (i >= 0) VORSCHAU.splice(i, 1); lsSet('lssbot_vorschau', VORSCHAU); (x.keys || []).forEach((k) => { try { engReset(k); } catch (e) {} }); saveEng(); renderEng(); lastShop = 0; }
    else log(`Freigabe: ${x.typ} an ${x.wache} – ${why || 'fehlgeschlagen'}`, 'warn');
    renderKauf();
    return ok;
  }
  function rejectEntry(x) {
    const i = VORSCHAU.indexOf(x); if (i >= 0) VORSCHAU.splice(i, 1); lsSet('lssbot_vorschau', VORSCHAU);
    vorschauBlock[x.bid + '|' + x.typ] = Date.now() + 7 * 864e5; lsSet('lssbot_vorschau_block', vorschauBlock);
    (x.keys || []).forEach((k) => delete vorschauSeen[k]); // anderer Vorschlag für denselben Engpass darf kommen
    log(`Vorschau: ${x.typ} an ${x.wache} abgelehnt – 7 Tage nicht mehr vorgeschlagen`, 'ok');
    renderKauf();
  }
  function renderKauf() {
    if (!ui.kauf) return;
    const on = S.engpassKauf, pv = S.kaufVorschau;
    const mode = !on ? 'Engpass-Kauf ist <b>aus</b>' : pv ? 'Kaufvorschau <b>an</b> – es wird nichts gekauft' : 'Engpass-Kauf <b>an</b> – kauft wirklich';
    const list = kaufView === 'vorschau' ? VORSCHAU : KAUF;
    const sum = list.filter((x) => x.t > Date.now() - 864e5).reduce((n, x) => n + (+x.preis || 0), 0);
    let h = kpi3([fmt(VORSCHAU.length), 'vorgemerkt'], [fmt(kaufHeute()) + ' Cr', 'heute gekauft'], [(+S.kaufMaxTag > 0 ? fmt(S.kaufMaxTag) + ' Cr' : '∞'), 'Tageslimit']);
    h += `<div class="day-sum" style="margin-top:0;border:0;padding-top:0">${mode} · ab ${fmt(S.engpassSchwelle)}× gefehlt</div>`;
    h += `<div class="bt"><button data-v="vorschau" class="${kaufView === 'vorschau' ? 'on' : ''}">Würde kaufen/bauen</button><button data-v="echt" class="${kaufView === 'echt' ? 'on' : ''}">Gekauft</button><button data-v="leer">Liste leeren</button></div>`;
    const buyable = VORSCHAU.filter((x) => ['fzg', 'erw', 'stufe'].includes(x.kind));
    if (kaufView === 'vorschau' && buyable.length > 1) { const tot = buyable.reduce((n, x) => n + (+x.preis || 0), 0); h += `<div class="bt"><button data-v="alle" class="${allArmed > Date.now() ? 'on' : ''}">${allArmed > Date.now() ? `Wirklich alle ${buyable.length} für ${fmt(tot)} Cr? Nochmal tippen` : `✓ Alle ${buyable.length} kaufen/bauen (${fmt(tot)} Cr)`}</button></div>`; }
    if (!list.length) h += `<div class="empty">${kaufView === 'vorschau' ? (on && pv ? 'Noch nichts vorgemerkt – der Bot prüft etwa alle 10 Minuten.' : 'Für die Vorschau: „Engpässe automatisch kaufen“ und „Kaufvorschau“ einschalten.') : 'Noch nichts gekauft.'}</div>`;
    else {
      h += `<div class="empty" style="padding:0 2px 6px">letzte 24 Std.: ${fmt(sum)} Cr</div>`;
      h += list.map((x, i) => {
        const sub = [escH(x.wache), x.km != null ? `${String(x.km).replace('.', ',')} km vom Engpass` : '', x.aus ? 'Erweiterung aus' : ''].filter(Boolean).join(' · ');
        const why = [escH(x.grund || ''), x.fehlt ? `${x.fehlt}× gefehlt` : '', x.entgangen ? `${fmt(x.entgangen)} Cr entgangen` : ''].filter(Boolean).join(' · ');
        const can = kaufView === 'vorschau' && (['fzg', 'erw', 'stufe'].includes(x.kind) || (x.kind === 'neu' && x.bt != null));
        const acts = kaufView === 'vorschau' ? `<span class="act">${can ? `<button data-a="ok" data-i="${i}"${x.busy ? ' disabled' : ''}>${x.busy ? '…' : '✓ ' + (x.kind === 'fzg' ? 'Kaufen' : 'Bauen')}</button>` : ''}<button data-a="no" data-i="${i}">✕ Ablehnen</button></span>` : '';
        return `<div class="bx" data-bid="${x.bid}"><b>${escH(x.typ)}</b><span class="r">${fmt(x.preis || 0)} Cr</span><em>${sub}</em><em>${bauWhen(x.t)}</em><em style="grid-column:1/3">${why}</em>${acts}</div>`;
      }).join('');
    }
    const sc = ui.kauf.scrollTop; ui.kauf.innerHTML = h; ui.kauf.scrollTop = sc;
    ui.kauf.querySelectorAll('.bt button').forEach((btn) => { btn.onclick = () => {
      if (btn.dataset.v === 'alle') {
        if (!(allArmed > Date.now())) { allArmed = Date.now() + 5000; renderKauf(); setTimeout(renderKauf, 5100); return; }
        allArmed = 0; (async () => { for (const x of VORSCHAU.filter((y) => ['fzg', 'erw', 'stufe'].includes(y.kind)).slice()) await approveEntry(x); })();
        return;
      }
      if (btn.dataset.v === 'leer') { const L = kaufView === 'vorschau' ? VORSCHAU : KAUF; L.length = 0; lsSet(kaufView === 'vorschau' ? 'lssbot_vorschau' : 'lssbot_kaeufe', L); if (kaufView === 'vorschau') Object.keys(vorschauSeen).forEach((k) => delete vorschauSeen[k]); }
      else kaufView = btn.dataset.v;
      renderKauf();
    }; });
    ui.kauf.querySelectorAll('.bx .act button').forEach((btn) => { btn.onclick = (ev) => { ev.stopPropagation(); const x = VORSCHAU[+btn.dataset.i]; if (!x) return; if (btn.dataset.a === 'ok') approveEntry(x); else rejectEntry(x); }; });
    ui.kauf.querySelectorAll('.bx[data-bid]').forEach((a) => { a.onclick = () => { try { UW.lightboxOpen('/buildings/' + a.dataset.bid); } catch (e) { window.open('/buildings/' + a.dataset.bid, '_blank'); } }; });
  }
  function renderReport() {
    if (!ui.report) return;
    const R = SESSION;
    if (!R) { ui.report.innerHTML = '<div class="empty">Noch keine Sitzung – der Bericht füllt sich, sobald du den Bot startest.</div>'; return; }
    const end = running ? Date.now() : (R.ende || Date.now());
    const ms = Math.max(1, end - R.start), hrs = ms / 3600e3;
    const dur = `${Math.floor(ms / 3600e3)} Std. ${Math.floor((ms % 3600e3) / 60e3)} Min.`;
    const earned = R.creditsStart != null && R.creditsEnde != null ? R.creditsEnde - R.creditsStart : null;
    const since = new Date(R.start).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const big = (v, l) => `<div class="kpi"><b>${v}</b><span>${l}</span></div>`;
    let h = `<div class="sess-head">${running ? 'Aktuelle Sitzung' : 'Letzte Sitzung'} · seit ${since} · ${dur}</div>`;
    h += '<div class="kpis">' + big(earned != null ? fmt(earned) + ' Cr' : '–', 'verdient') + big(earned != null ? fmt(Math.round(earned / hrs)) + ' Cr' : '–', 'pro Stunde') + big(fmt(R.alarme || 0), 'Alarmierungen') + '</div>';
    const rows = [
      ['Fahrzeuge geschickt', fmt(R.fahrzeuge || 0)], ['Verbandseinsätze mitgefahren', fmt(R.fr || 0)], ['Transporte', fmt(R.transporte || 0)],
      ['Mit Coins fertig', `${fmt(R.fertigCoins || 0)} (${fmt(R.coins || 0)} Coins)`], ['Käufe', `${fmt(R.kaeufe || 0)} (${fmt(R.kaufCredits || 0)} Cr)`],
      ['Gebäude gebaut', fmt(R.bauten || 0)], ['Ausgebildet', fmt(R.ausbildungen || 0)], ['Zuweisungen', fmt(R.zuweisungen || 0)], ['Abgezogen', fmt(R.abgezogen || 0)], ['Fahrzeuge verlegt', fmt(R.umzuege || 0)], ['Im Verband freigegeben', fmt(R.freigaben || 0)],
    ];
    h += '<table class="rep"><tbody>' + rows.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('') + '</tbody></table>';
    // Meine geteilten Einsätze
    let sh = []; try { sh = Object.entries(shared).filter(([id, u]) => u >= 1 && sharedCap[id]); } catch (e) {}
    if (sh.length) {
      sh.sort((a, b) => (a[1] === 1 ? 9e15 : a[1]) - (b[1] === 1 ? 9e15 : b[1]));
      h += `<div class="sh-head">Im Verband freigegeben (${sh.length})</div><div class="sh-list">` + sh.map(([id, u]) => {
        const c = sharedCap[id]; let st;
        if (u === 1) st = 'Sicherheitswache';
        else { const left = Math.round((u - Date.now()) / 60e3); const hm = new Date(u).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); st = left > 0 ? `${c.cl} ab ${hm} · noch ${left >= 60 ? Math.floor(left / 60) + ' Std. ' : ''}${left % 60} Min.` : `${c.cl} darf fahren (seit ${hm})`; }
        return `<a class="sh-it" data-mid="${id}"><span>${String(c.c).replace(/</g, '&lt;')}</span><em>${fmt(c.cr)} Cr · ${st}</em></a>`;
      }).join('') + '</div>';
    }
    let idle = []; try { idle = idleVehicles(lastApiVehicles); } catch (e) {}
    if (idle.length) {
      const by = {}; idle.forEach((v) => { const c = (GD.vehicleTypes[String(v.vehicle_type)] || {}).caption || v.vehicle_type_caption || '?'; by[c] = (by[c] || 0) + 1; });
      const top = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([c, n]) => `${n}× ${c}`).join(', ');
      h += `<div class="day-sum">Seit ${S.ungenutztTage}+ Tagen ohne Einsatz: <b>${idle.length} Fahrzeuge</b> – ${top}${Object.keys(by).length > 6 ? ' …' : ''}</div>`;
    }
    const d = REPORT[today()];
    if (d) {
      const de = d.creditsStart != null && d.creditsEnde != null ? fmt(d.creditsEnde - d.creditsStart) + ' Cr' : '–';
      h += `<div class="day-sum">Heute gesamt: <b>${de}</b> · ${fmt(d.alarme || 0)} Alarme · ${fmt(d.kaeufe || 0)} Käufe · ${fmt(d.ausbildungen || 0)} ausgebildet</div>`;
    }
    const tb = (WATCH.reports || [])[0];
    if (tb) h += `<div class="sh-head">Tagesbericht ${tb.day}</div><div class="day-sum">${tb.lines.map((l) => String(l).replace(/</g, '&lt;')).join('<br>')}</div>`;
    if (KETTEN.length) h += `<div class="sh-head">Kauf-Ketten (${KETTEN.length})</div><div class="day-sum">${KETTEN.slice(0, 12).map((k) => `${tname(k.vt)} · ${String(k.wache).replace(/</g, '&lt;')}${k.ext ? ' – wartet auf ' + String(k.ext).replace(/</g, '&lt;') : ''}`).join('<br>')}</div>`;
    ui.report.innerHTML = h;
    ui.report.querySelectorAll('.sh-it').forEach((a) => { a.onclick = () => { try { (unsafeWindow.lightboxOpen || window.lightboxOpen)('/missions/' + a.dataset.mid); } catch (e) { window.open('/missions/' + a.dataset.mid, '_blank'); } }; });
  }
  function showBanner(msg) { if (!ui.banner) return; ui.banner.hidden = false; ui.banner.textContent = '✓ ' + msg; }
  function renderRealbau() {
    if (!ui.lands) return;
    ui.lands.innerHTML = '';
    S.rbOrder.forEach((code, idx) => {
      const s = st(code), sel = S.rbSel.includes(code);
      const row = el('div', 'land' + (sel ? ' sel' : ''));
      const sw = el('label', 'sw sm'); const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = sel; sw.append(cb, el('span'));
      cb.onchange = () => { S.rbSel = cb.checked ? [...new Set([...S.rbSel, code])] : S.rbSel.filter((c) => c !== code); save(); renderRealbau(); };
      const name = el('div', 'lname'); name.textContent = LAENDER[code];
      const cache = rbCache(code);
      const chip = el('span', 'chip ' + (rbBusy(code) ? 'load' : s.status));
      chip.textContent = rbBusy(code) ? 'lädt …' : s.status === 'fertig' ? `fertig (${s.built})` : s.status === 'arbeit' ? `in Arbeit (${s.built} von ${s.total ?? '?'})` : (cache ? `offen · ${cache.items.length} Standorte` : 'offen');
      const btn = (txt, title, fn) => { const b = el('button', 'mini-btn'); b.textContent = txt; b.title = title; b.onclick = fn; return b; };
      const acts = el('div', 'acts');
      acts.append(
        btn('↑', 'nach oben', () => { if (idx > 0) { const o = S.rbOrder; [o[idx - 1], o[idx]] = [o[idx], o[idx - 1]]; save(); renderRealbau(); } }),
        btn('↓', 'nach unten', () => { const o = S.rbOrder; if (idx < o.length - 1) { [o[idx + 1], o[idx]] = [o[idx], o[idx + 1]]; save(); renderRealbau(); } }),
        btn('↻', 'Standorte neu laden', () => { rbLoadState(code, true); }),
        btn('⟲', 'wieder auf „offen“ setzen', () => { rbStatus[code] = { status: 'offen', built: 0, total: null }; saveRb(); renderRealbau(); log(`Realbau: ${LAENDER[code]} wieder offen`, 'buy'); }),
      );
      row.append(sw, name, chip, acts);
      ui.lands.appendChild(row);
    });
    if (S.realbauAktiv && rbWhy.msg) {
      const why = el('div', 'hint');
      why.textContent = `Stand ${new Date(rbWhy.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}: ${rbWhy.msg}`;
      ui.lands.appendChild(why);
    }
    ui.rblog.innerHTML = '';
    const entries = rbLog.slice(-60).reverse();
    if (!entries.length) ui.rblog.appendChild(el('div', 'empty', 'Noch nichts gebaut.'));
    entries.forEach((e) => {
      const r = el('div', 'rbrow' + (e.test ? ' test' : ''));
      const a = el('div', 'rbname'); a.textContent = (e.test ? '(Test) ' : '') + e.name;
      const b = el('div', 'rbmeta'); b.textContent = `${e.land} · ${e.typ} · ${fmt(e.kosten)} Cr · ${e.t}`;
      r.append(a, b); ui.rblog.appendChild(r);
    });
  }
  function syncFields() {
    Object.entries(ui.inputs || {}).forEach(([k, [i, type, f]]) => { if (type === 'bool') i.checked = !!S[k]; else i.value = S[k]; if (f && k in DEFAULTS) f.classList.toggle('chg', JSON.stringify(S[k]) !== JSON.stringify(DEFAULTS[k])); });
    (ui.groups || []).forEach((g) => { const n = g.querySelectorAll('.field.chg').length; const c = g.querySelector('.chg-n'); if (c) c.textContent = n ? n + ' geändert' : ''; });
  }

  function renderStats() {
    if (!ui.cph) return;
    const cph = creditsPerHour();
    ui.cph.textContent = cph == null ? '–' : fmt(cph);
    ui.alarms.textContent = fmt(STAT.alarms);
    const s = STAT.samples;
    ui.bal.textContent = liveBalance != null ? fmt(liveBalance) : s.length ? fmt(s[s.length - 1][1]) : '–';
    if (s.length >= 2) {
      const t0 = s[0][0], t1 = s[s.length - 1][0], v0 = s[0][2];
      const vs = s.map((x) => x[2] - v0), vmax = Math.max(1, ...vs);
      const pts = s.map((x, i) => [((x[0] - t0) / Math.max(1, t1 - t0)) * 300, 44 - (vs[i] / vmax) * 40]);
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      ui.line.setAttribute('d', d);
      ui.area.setAttribute('d', d + ` L300 46 L0 46 Z`);
    }
  }
  const engNearCache = {}; // key -> Name der nächsten eigenen Wache am Schwerpunkt (für die Anzeige)
  function engNearUpdate(buildings) { Object.keys(ENG).forEach((k) => { const h = engHot(k); if (!h) { delete engNearCache[k]; return; } let best = null, bd = Infinity; for (const b of buildings) { if (b.building_type === 7 || b.building_type === 4) continue; const d = haversine(h.c[0], h.c[1], b.latitude, b.longitude); if (d < bd) { bd = d; best = b; } } if (best) engNearCache[k] = 'bei ' + String(best.caption).slice(0, 34); }); }
  let rankInfo = { t: 0 };
  const esc2 = (x) => String(x == null ? '' : x).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  setInterval(() => { try { renderDone(); } catch (e) {} }, 20000); // Übersicht frisch halten, auch wenn ein Durchlauf länger dauert
  function renderStatus2() {
    if (!ui.status2) return;
    const V = lastApiVehicles || [];
    const c = { frei: 0, fahrt: 0, ort: 0, trans: 0 }; V.forEach((v) => { if (v.fms_real === 1 || v.fms_real === 2) c.frei++; else if (v.fms_real === 3) c.fahrt++; else if (v.fms_real === 4) c.ort++; else if (v.fms_real === 7) c.trans++; });
    const ms = lastMissions || []; const own = ms.filter((m) => m.user_id === GD.userId).length;
    const d = REPORT[today()] || {}; const earned = d.creditsStart != null && d.creditsEnde != null ? d.creditsEnde - d.creditsStart : null;
    const pot = ms.filter((m) => m.user_id === GD.userId).reduce((a, m) => a + (+m.average_credits || 0), 0);
    const dd = DONE[today()] || { ok: 0, miss: [] };
    const tile = (cls, big, small, sub) => `<div class="tile ${cls}"><b>${big}</b><span>${small}</span>${sub ? `<em>${sub}</em>` : ''}</div>`;
    const waitN = (lastMissions || []).filter((m) => m.user_id === GD.userId && !(+m.vehicle_state > 0) && !(m.sw && (+m.sw_start_in || 0) > (+S.swVorlaufS || 0))).length;
    ui.status2.innerHTML = '<div class="tiles">'
      + tile('', earned != null ? fmt(earned / 1000) + 'k' : '–', 'heute verdient', rankInfo.title ? esc2(rankInfo.title) : '')
      + tile('', fmt(c.frei), 'Fahrzeuge frei', `${fmt(c.fahrt)} unterwegs · ${fmt(c.ort)} vor Ort · ${fmt(c.trans)} Transport`)
      + tile(waitN > 40 ? 'red' : waitN > 20 ? 'yellow' : 'green', `${own}`, 'eigene Einsätze', `${ms.length - own} Verband · ${waitN} warten · Potenzial ${fmt(pot / 1000)}k`)
      + tile(slowFactor() > 1 ? 'yellow' : 'green', latEma ? Math.round(latEma) + ' ms' : '–', 'Ladezeit LSS', `${slowFactor() > 1 ? 'Bot bremst' : 'normal'}${anaVb.online != null ? ' · Verband ' + anaVb.online + ' online' : ''}`)
      + '</div>';
  }
  function renderDone() {
    renderStatus2();
    renderDonePair(ui.done, ui.doneList, 'doneOpen');
    renderDonePair(ui.done2, ui.doneList2, 'doneOpen2');
  }
  function renderDonePair(D, L0, openKey) {
    if (!D) return;
    const esc = (x) => String(x == null ? '' : x).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
    const d = DONE[today()] || { ok: 0, cr: 0, miss: [] };
    const own = (lastMissions || []).filter((m) => m.user_id === GD.userId);
    const inv = new Set((lastApiVehicles || []).filter((v) => v.target_type === 'mission' && (v.fms_real === 3 || v.fms_real === 4)).map((v) => v.target_id));
    const wait = own.filter((m) => !inv.has(m.id) && !(+m.vehicle_state > 0) && !(m.sw && (+m.sw_start_in || 0) > (+S.swVorlaufS || 0)));
    D.innerHTML = `<div class="day-sum" style="cursor:pointer">Heute: <a data-k="ok">✓ <b>${fmt(d.ok)}</b> abgeschlossen (${fmt(d.cr / 1000)}k Cr)</a> · <a data-k="miss">✗ <b>${fmt(d.miss.length)}</b> verpasst</a> · <a data-k="wait">⏳ <b>${fmt(wait.length)}</b> warten</a> · <a data-k="sw">📅 <b>${fmt(own.filter((m) => m.sw).length)}</b> geplant</a></div>`;
    const L = L0; if (!L) return;
    if (!ui[openKey] || ui[openKey] === 'ok') { L.hidden = !ui[openKey]; if (ui[openKey] === 'ok') L.innerHTML = `<div class="day-sum">${fmt(d.ok)} eigene Einsätze mit eigenen Fahrzeugen abgeschlossen, zusammen ca. ${fmt(d.cr)} Credits. Einzelheiten im Reiter „Analyse“.</div>`; return; }
    L.hidden = false;
    if (ui[openKey] === 'sw') {
      const sw = own.filter((m) => m.sw).sort((a, b) => (+a.sw_start_in || 0) - (+b.sw_start_in || 0));
      const vat = {}; (lastApiVehicles || []).forEach((v) => { if (v.target_type === 'mission') vat[v.target_id] = (vat[v.target_id] || 0) + 1; });
      L.innerHTML = sw.length ? `<div class="sh-list">${sw.map((m) => {
        const si = +m.sw_start_in || 0; const st = new Date(Date.now() + si * 1000).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
        let miss = ''; try { const j = JSON.parse(m.missing_text || '{}'); miss = [j.vehicles, j.personnel, j.other].filter(Boolean).join(', '); } catch (e) { miss = (m.missing_text || '').replace(/^[^:]*:/, ''); }
        const sendAt = si > (+S.swVorlaufS || 0) ? `wir schicken ab ${new Date(Date.now() + (si - (+S.swVorlaufS || 0)) * 1000).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}` : 'wird gefüllt';
        return `<a class="sh-it" data-mid="${m.id}"><span>${esc(m.caption)} · Start ${si > 0 ? st : 'läuft'}</span><em>${shared[m.id] ? 'freigegeben' : 'nicht freigegeben'} · ${vat[m.id] || 0} eigene Fzg · ${miss ? 'fehlt: ' + esc(miss) : '✓ komplett'} · ${sendAt}${swRemind[m.id] ? ' · Chat-Erinnerung gesendet' : ''}</em></a>`;
      }).join('')}</div>` : '<div class="empty">Keine geplanten Einsätze.</div>';
      L.querySelectorAll('[data-mid]').forEach((a) => { a.onclick = () => { try { (UW.lightboxOpen || window.lightboxOpen)('/missions/' + a.dataset.mid); } catch (e) { window.open('/missions/' + a.dataset.mid, '_blank'); } }; });
      return;
    }
    if (ui[openKey] === 'miss') {
      L.innerHTML = d.miss.length ? `<div class="sh-list">${d.miss.slice(0, 40).map((x) => `<div class="sh-it"><span>${new Date(x.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} ${esc(x.c)}</span><em>${fmt(x.cr)} Cr · ${esc(x.why)}</em></div>`).join('')}</div>` : '<div class="empty">Heute noch nichts verpasst.</div>';
    } else {
      wait.sort((a, b) => (+b.average_credits || 0) - (+a.average_credits || 0));
      L.innerHTML = wait.length ? `<div class="sh-list">${wait.slice(0, 40).map((m) => { const r = REASON.get(m.id); return `<a class="sh-it" data-mid="${m.id}"><span>${esc(m.caption)}</span><em>${fmt(+m.average_credits || 0)} Cr · ${esc(r ? r.txt : 'noch nicht geprüft')}</em></a>`; }).join('')}</div>` : '<div class="empty">Kein Einsatz wartet.</div>';
      L.querySelectorAll('[data-mid]').forEach((a) => { a.onclick = () => { try { (UW.lightboxOpen || window.lightboxOpen)('/missions/' + a.dataset.mid); } catch (e) { window.open('/missions/' + a.dataset.mid, '_blank'); } }; });
    }
  }
  function renderEng() {
    if (!ui.eng) return;
    const top = Object.entries(ENG).filter(([, n]) => n > 0).sort((a, b) => engValue(b[0]) - engValue(a[0])).slice(0, 6);
    ui.eng.innerHTML = '';
    if (!top.length) { ui.eng.appendChild(el('div', 'empty', 'Noch keine Engpässe – alles verfügbar.')); return; }
    const max = engValue(top[0][0]) || 1;
    top.forEach(([k, n]) => {
      const it = el('div', 'it');
      const a = el('span'); a.textContent = keyLabel(k);
      const h = engHot(k); const nb = h && engNearCache[k];
      if (nb) a.title = `Schwerpunkt: ${h.n} von ${h.all} Einsätzen im Umkreis von 4 km um ${nb}`;
      const b = el('span', 'n'); b.textContent = n + '×' + (ENGC[k] ? ' · ' + fmt(Math.round(ENGC[k] / 1000)) + 'k Cr' : '') + (ENGB[k] ? ' · ' + ENGB[k] + ' Fzg warten' : '') + (nb ? ' · ' + nb : '');
      const bar = el('div', 'bar'); const i = el('i'); i.style.width = Math.round((engValue(k) / max) * 100) + '%'; bar.appendChild(i);
      it.append(a, b, bar); ui.eng.appendChild(it);
    });
  }
  function updateUI() {
    if (!ui.pill) return;
    ui.pill.textContent = S.testmodus ? 'TEST' : 'LIVE';
    ui.pill.className = 'pill ' + (S.testmodus ? 'test' : 'live');
    ui.startBtn.textContent = running ? '■ Stoppen' : '▶ Starten';
    ui.startBtn.className = 'btn ' + (running ? 'stop' : 'go') + ' start';
    ui.verbandBtn.classList.toggle('on', !!S.verbandFR);
    ui.verbandBtn.textContent = S.verbandFR ? '✓ Verband' : 'Verband';
    ui.sub.textContent = running ? (S.testmodus ? 'läuft · Testmodus' : 'läuft') : 'gestoppt';
    ui.dots.forEach((d) => d.classList.toggle('run', running));
    ui.miniTxt.textContent = running ? 'LSS-Survivor läuft' : 'LSS-Survivor';
  }

  (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window).LSSBot = { start, stop, personalJetzt: async () => { if (!Object.keys(GD.vehicleTypes || {}).length) await refreshData(); Object.keys(staffSkip).forEach((k) => delete staffSkip[k]); const v = await getJSON('/api/vehicles'); const z = await assignStaff(v, true, 200); const a = await trainStaff(v, true); return { zugewiesen: z, inAusbildung: a }; }, settings: () => S, backupNow, exportSettings: settingsExport, set: (o) => { Object.assign(S, o); save(); rebuildTypeLimits(); syncFields(); updateUI(); }, _internals: { needTest: (txt) => { const r = splitMissing(txt); return { sp: r.sp, items: r.items.map(([n, c, h]) => { const k = captionToKey(c); return [n, c, !!h, k || '??', k ? (h ? Math.ceil(n / headCap(k)) : n) : 0]; }) }; }, unlockAnalysis, moveTick: (f) => moveTick(lastApiVehicles, f), renderAnalyse, ERTRAG, GAPS, VBENG, shareAllowed, engpassAusbau, ENG, ENGC, ENGPOS, ENGPTS, engHot, parseMissionPage, splitMissing, computeNeeds, select, captionToKey, GD, ENG, STAT, rbMissing, haversine, rbStatus, st, reserved } };


  // ================================================================== Ein-Klick-Alarm: Alarm-Knopf in der Einsatzliste schickt direkt
  let ocRoot = null, ocBusy = new Set();
  function ocToast(html, kind, btns, ms) {
    if (!ocRoot) {
      const host = document.createElement('div'); host.id = 'lssbot-oneclick'; host.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:100001;';
      document.body.appendChild(host); ocRoot = host.attachShadow({ mode: 'open' });
      ocRoot.innerHTML = `<style>.box{display:flex;flex-direction:column;gap:6px;align-items:center}
        .t{min-width:320px;max-width:560px;font:13px/1.4 system-ui,sans-serif;color:#e8eef5;background:#16202b;border:1px solid #2a3a4c;border-left:5px solid #3b82f6;border-radius:10px;padding:9px 12px;box-shadow:0 8px 28px #000a}
        .t.ok{border-left-color:#22c55e}.t.err{border-left-color:#ef4444}.t.warn{border-left-color:#f59e0b}
        .t b{color:#fff}.bt{display:flex;gap:6px;margin-top:7px;flex-wrap:wrap}
        button{font:12px system-ui;border:0;border-radius:6px;padding:4px 10px;cursor:pointer;background:#2f4a66;color:#fff}button.r{background:#c0392b}button.g{background:#3b4a5a}</style><div class="box"></div>`;
    }
    const box = ocRoot.querySelector('.box');
    const t = document.createElement('div'); t.className = 't ' + (kind || ''); t.innerHTML = html;
    if (btns && btns.length) { const b = document.createElement('div'); b.className = 'bt'; btns.forEach(([txt, cls, fn]) => { const x = document.createElement('button'); x.textContent = txt; if (cls) x.className = cls; x.onclick = () => { t.remove(); fn && fn(); }; b.appendChild(x); }); const c = document.createElement('button'); c.textContent = '✕'; c.className = 'g'; c.onclick = () => t.remove(); b.appendChild(c); t.appendChild(b); }
    box.appendChild(t); while (box.children.length > 4) box.firstChild.remove();
    if (ms !== 0) setTimeout(() => t.remove(), ms || (btns && btns.length ? 30000 : 7000));
    return t;
  }
  const ocEsc = (v) => String(v == null ? '' : v).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  async function oneClickAlarm(mid, force) {
    if (ocBusy.has(mid)) return; ocBusy.add(mid);
    const wait = force ? null : ocToast('⏳ Prüfe Einsatz …', '', null, 0);
    try {
      if (!Object.keys(GD.missionTypes || {}).length || !GD.userId) await refreshData();
      const missions = (await getJSON('/map/missions_json', true)).missions || [];
      const m = missions.find((x) => x.id === mid) || { id: mid, caption: 'Einsatz' };
      if (Date.now() - apiFetchedAt > 30000 || !lastApiVehicles.length) { lastApiVehicles = await getJSON('/api/vehicles'); apiFetchedAt = Date.now(); }
      const inv = lastApiVehicles.filter((v) => v.target_type === 'mission' && v.target_id === mid && (v.fms_real === 3 || v.fms_real === 4)).map((v) => ({ id: v.id, type: v.vehicle_type, fms: v.fms_real }));
      const page = parseMissionPage(await getText('/missions/' + mid, true));
      if (!page.fields.length) { if (wait) wait.remove(); ocToast(`<b>${ocEsc(m.caption)}</b><br>Einsatz lässt sich nicht alarmieren (schon beendet?).`, 'err'); return; }
      const { needs, water: w, foam: f, pump: pu } = computeNeeds(m, page, inv);
      // Schlussfahrzeug-Regel: bei freigegebenen eigenen und bei fremden Verbandseinsätzen ELW/FüKw nicht mitschicken
      const foreign = m.user_id && m.user_id !== GD.userId;
      const noLead = isOpenShared(mid) || foreign;
      if (noLead) CLOSE_KEYS.forEach((k) => delete needs[k]);
      const selPage = noLead ? Object.assign({}, page, { vehicles: page.vehicles.filter((x) => !isLeadType(x.type)) }) : page;
      if (!Object.keys(needs).length && w <= 0 && f <= 0 && pu <= 0) { if (wait) wait.remove(); ocToast(`<b>${ocEsc(m.caption)}</b><br>Es ist schon alles unterwegs oder vor Ort.`, 'ok'); return; }
      let { chosen, missing } = select(selPage, needs, w, f, pu);
      if (Object.keys(missing).length && await loadMoreVehicles(mid, page)) ({ chosen, missing } = select(noLead ? Object.assign({}, page, { vehicles: page.vehicles.filter((x) => !isLeadType(x.type)) }) : page, needs, w, f, pu));
      if (wait) wait.remove();
      const label = (ids2) => { const c = {}; ids2.forEach((id) => { const v = (page.vehicles || []).find((x) => x.id === id); const n = v ? tname(v.type) : '?'; c[n] = (c[n] || 0) + 1; }); return Object.entries(c).map(([n, k]) => k + '× ' + n).join(', '); };
      const mtxt = missTxt(missing);
      const nachf = !!page.missing && (inv.length > 0 || +m.vehicle_state > 0); // Nachforderung im laufenden Einsatz: schicken, was frei ist
      const leadNote = noLead ? '<br><span style="color:#93a7bd">ELW/FüKw nicht mitgeschickt (Schlussfahrzeug erst nach der Endzeit).</span>' : '';
      if (mtxt && !force && !(nachf && chosen.length)) {
        const btns = [];
        if (chosen.length) btns.push([`Trotzdem schicken (${chosen.length})`, 'r', () => oneClickAlarm(mid, true)]);
        btns.push(['Fenster öffnen', '', () => { try { (UW.lightboxOpen || window.lightboxOpen)('/missions/' + mid); } catch (e) { window.open('/missions/' + mid, '_blank'); } }]);
        ocToast(`<b>${ocEsc(m.caption)}</b> – <b style="color:#fca5a5">nicht komplett</b><br>Fehlt: ${ocEsc(mtxt)}${chosen.length ? '<br>Verfügbar wäre: ' + ocEsc(label(chosen)) : '<br>Gerade ist nichts Passendes frei.'}${leadNote}`, 'err', btns);
        return;
      }
      if (!chosen.length) { ocToast(`<b>${ocEsc(m.caption)}</b><br>Gerade ist nichts Passendes frei${mtxt ? ' – fehlt: ' + ocEsc(mtxt) : ''}.`, 'err'); return; }
      const ok = await alarm(m, page, chosen);
      if (ok) {
        chosen.forEach((id) => reserved.set(id, Date.now() + 180000));
        recentlySent.set(mid, { t: Date.now(), vehicles: chosen.map((id) => ({ id, type: ((page.vehicles || []).find((x) => x.id === id) || {}).type })) });
        log(`Ein-Klick-Alarm ${m.caption}: ${label(chosen)}${mtxt ? ' – fehlt noch ' + mtxt : ''}${S.testmodus ? ' (Test)' : ''}`, 'ok');
        ocToast(`<b>${ocEsc(m.caption)}</b> – ${mtxt ? 'teilweise' : 'komplett'} alarmiert${S.testmodus ? ' (Testmodus: nichts geschickt)' : ''}<br>${ocEsc(label(chosen))}${mtxt ? '<br><span style="color:#fca5a5">Fehlt noch: ' + ocEsc(mtxt) + '</span>' : ''}${leadNote}`, mtxt ? 'warn' : 'ok');
      } else ocToast(`<b>${ocEsc(m.caption)}</b><br>Alarmieren hat nicht geklappt – das Spiel hat abgelehnt.`, 'err');
    } catch (e) { if (wait) wait.remove(); ocToast('Ein-Klick-Alarm: Fehler – ' + ocEsc(e.message), 'err'); }
    finally { ocBusy.delete(mid); }
  }
  document.addEventListener('click', (e) => {
    if (!S.einKlickAlarm || e.button !== 0 || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    const a = e.target && e.target.closest && e.target.closest('a.mission-alarm-button');
    if (!a || !a.closest('#missions')) return;
    const mid = +(((a.getAttribute('href') || '').match(/missions\/(\d+)/) || [])[1]); if (!mid) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    oneClickAlarm(mid, false);
  }, true);

  buildUI();
  setInterval(() => { try { swHook(); swRender(); swOwners(); renderSwAdmin(); } catch (e) {} }, 5000); // Sprechwunsch-Anzeige läuft auch bei gestopptem Bot
  log('Bereit. Im Testmodus starten und das Protokoll prüfen.');
  if (S.autostart && lsGet('lssbot_running', 0)) start(true);
})();
