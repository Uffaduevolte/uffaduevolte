# DUEL! ARENA — La sfida delle due squadre

DUEL! ARENA è un game show per due squadre, realizzato con HTML, CSS e JavaScript vanilla. Si gioca direttamente nel browser: non servono installazioni, account, server o servizi esterni. La partita, i nomi e i punteggi vengono conservati sul dispositivo.

## Avvio

Apri `index.html` con un browser moderno. Per provarlo in locale puoi anche avviare un server statico dalla cartella (ad esempio `python3 -m http.server 8000`) e visitare `http://localhost:8000`.

## Come si gioca

1. Inserisci i nomi delle squadre e scegli turni, difficoltà e durata delle prove.
2. Premi **INIZIA LA SFIDA**. Le squadre si alternano; la ruota seleziona una delle otto prove.
3. Completa la prova prima che scada il tempo. Il gioco assegna il punteggio secondo la prestazione e mostra il riepilogo del turno.
4. Al termine dei turni viene annunciato il risultato; in caso di parità parte uno spareggio automatico.

Le prove sono: Occhio di falco, Memoria lampo, Il cervellone, Cosa manca?, Parola misteriosa, Il numero segreto, Riflessi e Ruota della fortuna.

## Telecomando, tastiera e puntatore

- Puntatore del telecomando o mouse: seleziona i pulsanti grandi sullo schermo.
- Frecce: spostano il focus fra gli elementi interattivi; **Enter** attiva la selezione.
- **Backspace** / **Escape**: torna al riepilogo o annulla la ruota in corso. Non abbandona una prova attiva.
- Il pulsante **♫** attiva o disattiva i suoni sintetizzati dal browser dopo un'interazione dell'utente.
- Il pulsante **↻** consente di avviare una nuova partita (conferma richiesta).

## Pubblicazione gratuita su GitHub Pages

Il gioco si trova nella radice del repository pubblico `Uffaduevolte/uffaduevolte`, già configurato per GitHub Pages dal branch `main`. L'indirizzo pubblico è:

**https://uffaduevolte.github.io/uffaduevolte/**

Apri l'indirizzo sul browser della Smart TV LG. La prima visita richiede internet; dopo il caricamento, il service worker conserva i file dell'app per l'utilizzo offline sui browser compatibili. Le modifiche future nella radice di `main` verranno pubblicate da GitHub Pages.

Il gioco non carica risorse esterne: usa font di sistema, grafica SVG/CSS e suoni generati nel browser. Su browser compatibili, un service worker conserva i file dell'app dopo la prima visita per consentire anche il riavvio offline.
