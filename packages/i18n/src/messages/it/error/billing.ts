import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/billing";

export const messages = {
  "error.billing.lifecycleFailed":
    "Non è stato possibile cambiare il piano del server. Aggiorna Fatturazione e riprova.",
  "error.billing.confirmMismatch": "Scrivi il nome del server per eliminarlo.",
  "error.billing.restartBusy": "Il server non può riavviarsi ora. Riprova tra un minuto.",
  "error.billing.restartUnavailable": "Questo server non può riavviarsi da qui. Contatta l’assistenza.",
  "error.billing.planRequired": "Il piano di questo server è terminato. Rinnovalo per avviare il server.",
  "error.billing.planSoldOut": "Questo piano è esaurito. Scegli un altro piano.",
  "error.billing.storageUnavailable": "Questo spazio di archiviazione non è disponibile per questo server.",
  "error.billing.storagePaymentFailed":
    "Il pagamento per lo spazio di archiviazione non è riuscito. Aggiorna il metodo di pagamento e riprova.",
  "error.billing.planChangeUnavailable": "Questo cambio di piano non è disponibile per questo server.",
  "error.billing.planPaymentFailed":
    "Il pagamento per il nuovo piano non è riuscito. Aggiorna il metodo di pagamento e riprova.",
  "error.billing.planQuoteExpired": "Il prezzo è cambiato. Controlla il nuovo prezzo e riprova.",
  "error.billing.licenseExists": "Questo account ha già una licenza. Modifica invece i suoi utenti.",
  "error.billing.licenseCurrency": "La licenza deve usare la valuta degli altri piani.",
  "error.billing.planCurrency": "Un nuovo piano deve usare la valuta degli altri piani.",
  "error.billing.licenseUsersInUse": "La licenza non può avere meno utenti delle persone che la usano ora.",
  "error.billing.licensePaymentFailed":
    "Il pagamento per gli utenti aggiunti non è riuscito. Aggiorna il metodo di pagamento e riprova.",
  "error.billing.licenseUnavailable": "Le licenze non sono disponibili ora.",
  "error.billing.creditsUnavailable": "I crediti non sono disponibili al momento.",
  "error.billing.creditsNotEnough": "Non ci sono abbastanza crediti per questo spostamento.",
  "error.billing.creditsServerOwner": "Solo il proprietario del server può spostare i suoi crediti.",
  "error.billing.creditsServerMember": "Puoi acquistare crediti solo per un server di cui sei membro.",
  "error.billing.creditsCurrency": "I crediti devono utilizzare la valuta degli altri tuoi piani.",
  "error.billing.creditsSpendNotEnough": "Non ci sono abbastanza crediti per questa generazione.",
  "error.billing.creditsSpendMember": "Puoi utilizzare solo i crediti di un server di cui sei membro.",
  "error.billing.creditsJobConflict": "Questa generazione sta già usando altri crediti.",
  "error.billing.googleAppsHostRequired": "Solo un server OpenBot può acquistare chiamate alle app Google.",
  "error.billing.googleAppsRequestInvalid": "La richiesta di chiamate alle app Google non è valida.",
  "error.billing.googleAppsMonthInvalid":
    "Puoi acquistare chiamate alle app Google solo per questo mese o per il mese scorso.",
  "error.billing.googleAppsBlockReleased":
    "Questo acquisto di chiamate alle app Google è stato interrotto. Invialo di nuovo con un nuovo ID richiesta.",
  "error.billing.creditCodeInvalid": "Questo codice non è valido. Controllalo e riprova.",
  "error.billing.creditCodeRedeemed": "Hai già riscattato questo codice.",
  "error.billing.creditCodeExpired": "Questo codice è scaduto.",
  "error.billing.creditCodeUsed": "Questo codice è già stato usato.",
  "error.billing.creditCodeAttempts": "Troppi tentativi. Riprova tra un'ora.",
  "error.billing.creditCodeServerMember": "Puoi riscattare un codice solo per un server di cui sei membro.",
  "error.billing.mediaUnavailable": "La generazione con crediti non è disponibile ora. Riprova più tardi.",
  "error.billing.mediaModelUnavailable": "Questo modello non è disponibile per la generazione con crediti.",
  "error.billing.mediaRequestInvalid": "Le impostazioni di generazione non corrispondono a questo modello.",
  "error.billing.mediaRequestRefused": "Il modello ha rifiutato questa generazione. Non sono stati utilizzati crediti.",
  "error.billing.mediaContentRefused":
    "Il controllo di sicurezza del modello ha rifiutato il prompt o le immagini. Spesso rifiuta persone reali, personaggi famosi, marchi, violenza e contenuti per adulti. Modificali e riprova. Non sono stati usati crediti.",
  "error.billing.mediaBusy": "Il servizio di generazione è occupato ora. Riprova tra poco.",
  "error.billing.mediaJobNotFound": "Questa generazione non è stata trovata.",
  "error.billing.mediaResultUnavailable":
    "Il risultato di questa generazione non è disponibile ora. Riprova più tardi.",
  "error.billing.mediaSignInRequired": "Accedi o usa un server per generare con crediti.",
  "error.billing.licenseOneUser": "Questa licenza è per 1 utente. Passa a Team per aggiungere utenti.",
  "error.billing.licensePlanChange":
    "Questa licenza non può passare a quel piano. Annullala e acquista il nuovo piano.",
  "error.billing.noLicense": "Questo account non ha una licenza.",
  "error.billing.countryRequired":
    "Indica il paese di fatturazione prima di pagare. Aggiorna OpenBot per farlo, poi riprova.",
  "error.billing.detailsInvalid": "Controlla il paese e la partita IVA. La partita IVA deve essere del paese scelto.",
  "error.billing.vatIdInvalid":
    "Il sistema IVA dell’UE non conosce questa partita IVA. Controlla il numero o continua senza partita IVA.",
  "error.billing.vatUnavailable": "Il pagamento non è disponibile ora. Riprova più tardi.",
  "error.billing.invalidRequest": "La richiesta di fatturazione non è valida.",
  "error.billing.invalidResponse": "La risposta di fatturazione non è valida.",
  "error.billing.notStripePage": "La pagina di fatturazione non è una pagina Stripe.",
  "error.billing.customServerOfferMissing": "Questo server non ha un piano da pagare.",
  "error.billing.checkoutUnavailable": "Il pagamento non può iniziare ora. Riprova tra un minuto.",
} as const satisfies PartialTranslation<typeof source>;
