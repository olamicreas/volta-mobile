import AsyncStorage from '@react-native-async-storage/async-storage';
import { DeviceEventEmitter, Alert } from 'react-native';
import { useState, useEffect } from 'react';

export const LANGUAGES = {
  EN: 'en',
  FR: 'fr',
};

export const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English (Anglais)', flag: '🇬🇧', sub: 'English' },
  { code: 'fr', label: 'Français (French)', flag: '🇬🇳', sub: 'Français' },
];

export const translations = {
  en: {
    // Language prompt
    'lang.prompt_title': 'Select Language / Choisir la langue',
    'lang.prompt_msg': 'Which language would you like the app to display in?\nDans quelle langue souhaitez-vous afficher l\'application ?',
    'lang.en': 'English (Anglais)',
    'lang.fr': 'Français (French)',
    'lang.select_preferred': 'Select your preferred language',
    'lang.continue': 'Continue',

    // Common
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.back': 'Back',
    'common.done': 'Done',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.loading': 'Loading...',
    'common.later': 'Later',
    'common.now': 'Now',
    'common.close': 'Close',

    // Auth (Driver)
    'auth.welcome': 'Volta Driver Partner',
    'auth.tagline': 'Earn on your terms in Conakry',
    'auth.driver_login': 'Driver Login',
    'auth.apply_to_drive': 'Apply to Drive',
    'auth.become_or_login': 'Become a driver or login',
    'auth.vehicle_setup': 'Vehicle Setup',
    'auth.how_drive': 'How will you drive with us?',
    'auth.final_details': 'Final Details',
    'auth.upload_docs': 'Upload required documents',
    'auth.enter_phone_sub': 'Enter your phone number to go online.',
    'auth.join_network_sub': 'Join the Volta network.',
    'auth.login_btn': 'Login',
    'auth.phone_placeholder': 'Phone number (+224...)',
    'auth.send_code': 'Continue',
    'auth.enter_code_title': 'Enter Code',
    'auth.enter_code_sub': 'We sent a 4-digit verification code to',
    'auth.verify_btn': 'Verify & Continue',
    'auth.invalid_code': 'Invalid verification code',
    'auth.invalid_phone': 'Enter a valid phone number',
    'auth.profile_title': 'Driver Registration',
    'auth.first_name': 'FIRST NAME',
    'auth.last_name': 'LAST NAME',
    'auth.email': 'EMAIL ADDRESS',
    'auth.save_profile': 'Submit Profile',
    'auth.upload_photo': 'Upload Profile Photo',
    'auth.change_photo': 'Change Profile Photo',
    'auth.complete_profile': 'Complete Profile',
    'auth.own_vehicle': 'I have my own vehicle',
    'auth.company_vehicle': 'I need a company vehicle',
    'auth.fleet_program': 'Company Fleet Program',
    'auth.fleet_program_desc': 'You are applying for a company-provided car. No vehicle registration required. A company vehicle will be assigned to your account after administrative review.',
    'auth.car_make_model': 'CAR MAKE & MODEL',
    'auth.car_make_placeholder': 'e.g. Toyota Prius 2018',
    'auth.license_plate': 'LICENSE PLATE',
    'auth.plate_placeholder': 'e.g. RC-1234-A',
    'auth.required_docs': 'Required Documents',
    'auth.upload_license': 'Upload Driver License',
    'auth.license_uploaded': 'Driver License Uploaded',
    'auth.upload_carte_grise': 'Upload Vehicle Registration',
    'auth.carte_grise_uploaded': 'Vehicle Registration Uploaded',
    'auth.finish_setup': 'Finish Setup',
    'auth.otp_placeholder': 'Enter 4-digit OTP',
    'auth.verify_login': 'Verify & Login',

    // Driver Dashboard
    'driver.offline': 'OFFLINE',
    'driver.online': 'ONLINE',
    'driver.go_online': 'GO ONLINE',
    'driver.go_offline': 'GO OFFLINE',
    'driver.todays_earnings': "Today's Earnings",
    'driver.online_finding': 'Online · Finding Trips...',
    'driver.you_are_offline': 'You are currently offline',
    'driver.tap_go_sub': 'Tap GO to start receiving requests',
    'driver.trips_today': 'Trips Today',
    'driver.acceptance_rate': 'Acceptance',
    'driver.rating': 'Rating',
    'driver.go': 'GO',
    'driver.stop': 'STOP',
    'driver.nav_safety': 'Safety',
    'driver.nav_settings': 'Settings',
    'driver.nav_promo': 'Promo',

    // Trip Request Modal
    'driver.new_request': 'New Trip Request!',
    'driver.premium_trip': 'Premium Trip',
    'driver.pickup': 'Pick up at',
    'driver.destination': 'Destination',
    'driver.estimated_fare': 'Estimated Fare',
    'driver.includes_tip': 'Includes expected tip',
    'driver.min_away': '{min} min away',
    'driver.min_trip': '{min} min trip',
    'driver.customer': 'Customer',
    'driver.trips_count': '{count}+ Trips',
    'driver.accept': 'Tap to Accept',
    'driver.decline': 'Decline',

    // Active Trip (Driver)
    'driver.head_to': 'Head to {name}',
    'driver.en_route_passenger': 'En route to passenger',
    'driver.en_route_dest': 'En route to destination',
    'driver.picking_up': 'Picking up {name}',
    'driver.driving': 'Driving {name}',
    'driver.slide_arrive': 'Slide to Arrive',
    'driver.slide_complete': 'Slide to Complete',
    'driver.arriving_soon': 'Arriving soon',
    'driver.en_route_dropoff': 'En route to dropoff',
    'driver.en_route_pickup': 'En route to pickup',
    'driver.arrived_pickup': 'I Have Arrived',
    'driver.start_trip': 'Start Trip',
    'driver.trip_in_progress': 'Trip In Progress',
    'driver.navigate': 'Navigate',
    'driver.complete_trip': 'Complete Trip',
    'driver.call': 'Call Passenger',
    'driver.chat': 'Chat',
    'driver.ride_ended': 'Ride Ended',
    'driver.passenger_paying_cash': 'Passenger Paying Cash',
    'driver.card_payment': 'Card Payment (Stripe)',
    'driver.mobile_payment': 'Mobile Payment (Flutterwave)',
    'driver.collect_cash_note': 'Please collect the cash directly from the passenger, then tap below to confirm.',
    'driver.passenger_paying_phone': 'The passenger is completing payment on their phone. This screen will automatically update once confirmed.',
    'driver.confirm_collected': 'Confirm Payment Collected',
    'driver.confirm_cash_received': 'Confirm Cash Received',
    'driver.cash_received_title': 'Cash Received',
    'driver.cash_received_msg': 'Confirm that the passenger paid you in cash?',
    'driver.yes_confirm_cash': 'Yes, Confirm Cash',
    'driver.passenger_paid_cash_instead': 'Passenger Paid Cash Instead',
    'driver.phone_unavailable': 'Phone Unavailable',
    'driver.customer_no_phone': 'The customer has not provided a phone number.',
    'driver.call_not_supported': 'Phone calls cannot be placed directly from this device.',
    'driver.call_failed': 'Could not open dialer.',

    // Menu / Account / Preferences
    'driver.menu_account': 'Account & Profile',
    'driver.menu_earnings': 'Earnings & Wallet',
    'driver.menu_vehicle': 'Vehicle Details',
    'driver.menu_safety': 'Driver Safety',
    'driver.menu_preferences': 'Preferences',
    'driver.menu_language': 'Language / Langue',
    'driver.menu_support': 'Support',
    'driver.menu_logout': 'Log Out',
    'driver.logout_confirm': 'Are you sure you want to log out?',

    // Cancellation Screen
    'cancel.title': 'Cancel Trip',
    'cancel.warning_title': 'Cancel Trip?',
    'cancel.warning_sub': 'Canceling trips can affect your cancellation rate and eligibility for Volta Pro status.',
    'cancel.reason_title': 'Reason for cancellation',
    'cancel.reason_not_here': "Rider isn't here",
    'cancel.reason_too_many': 'Rider has too many people',
    'cancel.reason_no_seat': "Rider doesn't have child seat",
    'cancel.reason_luggage': 'Too much luggage',
    'cancel.reason_unsafe': "I don't feel safe",
    'cancel.reason_vehicle': 'Vehicle issue',
    'cancel.reason_other': 'Other',
    'cancel.confirm_btn': 'Confirm Cancel',
    'cancel.keep_btn': "Don't Cancel",

    // Safety Screen
    'safety.title': 'Safety Toolkit',
    'safety.emergency_title': 'Emergency Assistance',
    'safety.emergency_sub': 'Dial 911 and share live location with authorities',
    'safety.share_title': 'Share My Trip',
    'safety.share_sub': 'Let loved ones track your location',
    'safety.setup_btn': 'Setup',
    'safety.audio_title': 'Audio Recording',
    'safety.audio_sub': 'Record audio during trips for safety',
    'safety.enable_btn': 'Enable',

    // Vehicle & Documents Screen
    'vehicle.title': 'Vehicle & Documents',
    'vehicle.app_rejected': 'Application Rejected',
    'vehicle.reason_label': 'Reason: {reason}',
    'vehicle.rejection_default': 'Please re-upload clear photos of your required documents.',
    'vehicle.fleet_car': 'Company Fleet Car',
    'vehicle.own_car': 'Own Vehicle',
    'vehicle.verified': 'Verified Driver',
    'vehicle.rejected': 'Rejected',
    'vehicle.under_review': 'Under Review',
    'vehicle.fleet_status': 'Company Fleet Status',
    'vehicle.assigned_car': 'Assigned Car:',
    'vehicle.license_plate': 'License Plate:',
    'vehicle.color': 'Color:',
    'vehicle.queue_note': 'Your request is queued. An administrator will assign an official vehicle once review is complete.',
    'vehicle.doc_verification': 'Document Verification',
    'vehicle.driver_license': "Driver's License",
    'vehicle.approved_encrypted': 'Approved & Encrypted',
    'vehicle.submitted_encrypted': 'Submitted (Encrypted)',
    'vehicle.carte_grise': 'Vehicle Registration (Carte Grise)',
    'vehicle.fleet_provided': 'Company Fleet Provided (Not Required)',
    'vehicle.approved': 'Approved',
    'vehicle.submitted': 'Submitted',

    // Earnings Screen
    'earnings.title': 'Driver Earnings',
    'earnings.trip_completed': 'Trip Completed!',
    'earnings.added_wallet': 'Added to your driver earnings wallet',
    'earnings.total_balance': 'Total Wallet Balance',
    'earnings.trips_completed_sub': '{count} {trips} completed · Great work, {name}! 🎉',
    'earnings.trip_singular': 'trip',
    'earnings.trip_plural': 'trips',
    'earnings.rating': 'Rating',
    'earnings.completed_rides': 'Completed Rides',

    // Wallet Screen
    'wallet.title': 'Earnings & Wallet',
    'wallet.available_balance': 'Available Balance',
    'wallet.cash_out': 'Cash Out Now',
    'wallet.summary': 'Summary',
    'wallet.completed_trips': 'Completed Trips',
    'wallet.rating': 'Rating',
    'wallet.payout_account': 'Payout Account',
    'wallet.registered_phone': 'Registered Payout Phone',
    'wallet.no_phone': 'No phone registered',

    // Preferences Screen
    'preferences.title': 'Driving Preferences',
    'preferences.voice_nav': 'Voice Navigation',
    'preferences.voice_nav_sub': 'Spoken turn-by-turn directions',
    'preferences.auto_nav': 'Auto-Navigate',
    'preferences.auto_nav_sub': 'Start directions automatically',
    'preferences.receive_black': 'Receive Volta Black',
    'preferences.receive_black_sub': 'Accept premium luxury requests',

    // Feedback Screen
    'feedback.title': 'Rider Feedback',
    'feedback.lifetime_trips': 'Based on {count} lifetime trips',
    'feedback.top_compliments': 'Top Compliments',
    'feedback.excellent_service': 'Excellent Service',
    'feedback.clean_car': 'Clean Car',
    'feedback.great_conversation': 'Great Conversation',
    'feedback.recent_comments': 'Recent Comments',

    // Promo Screen
    'promo.title': 'Opportunities',
    'promo.rush_hour': 'Morning Rush Hour',
    'promo.rush_hour_sub': 'Earn +25% on all trips originating from Kaloum between 7 AM and 9 AM.',
    'promo.weekend_bonus': 'Weekend Bonus',
    'promo.weekend_bonus_sub': 'Complete 20 trips this weekend to unlock a 500,000 GNF bonus.',

    // Support Screen
    'support.title': 'Driver Support',
    'support.chat_support': 'Chat with Support',
    'support.call_priority': 'Call Priority Line',
    'support.help_topics': 'Help Topics',
    'support.topic_fare': 'Fare adjustments',
    'support.topic_account': 'Account disabled',
    'support.topic_inspection': 'Vehicle inspection',
    'support.topic_report': 'Reporting a rider',
    'support.topic_crash': 'App crashing',

    // Chat Screen
    'chat.passenger_active': 'Passenger · Active Trip',
    'chat.direct_rider_chat': 'Direct Rider Chat',
    'chat.direct_rider_sub': 'Notify your rider about arrival time, traffic, or confirm pickup location.',
    'chat.type_message': 'Type a message to passenger...',
    'chat.reply_arrived': 'I have arrived at pickup',
    'chat.reply_on_way': "I'm on my way",
    'chat.reply_traffic': 'Traffic delay, arriving shortly',
    'chat.reply_outside': "I'm waiting outside",
    'chat.reply_okay': 'Okay, sounds good!',

    // App global alerts
    'app.complete_profile_title': 'Complete Driver Profile',
    'app.complete_profile_msg': 'Welcome to Volta Driver! Your profile details are incomplete. Please complete your profile to finish setting up your account.',
    'app.complete_profile_btn': 'Complete Profile',
    'app.vehicle_setup_title': 'Complete Vehicle Setup',
    'app.vehicle_setup_msg': 'Your vehicle details are incomplete. Please complete your vehicle profile and document uploads.',
    'app.vehicle_setup_btn': 'Setup Vehicle',
    'app.action_failed': 'Action Failed',
  },

  fr: {
    // Language prompt
    'lang.prompt_title': 'Choisir la langue / Select Language',
    'lang.prompt_msg': 'Dans quelle langue souhaitez-vous afficher l\'application ?\nWhich language would you like the app to display in?',
    'lang.en': 'English (Anglais)',
    'lang.fr': 'Français (French)',
    'lang.select_preferred': 'Sélectionnez votre langue préférée',
    'lang.continue': 'Continuer',

    // Common
    'common.cancel': 'Annuler',
    'common.confirm': 'Confirmer',
    'common.save': 'Enregistrer',
    'common.delete': 'Supprimer',
    'common.back': 'Retour',
    'common.done': 'Terminé',
    'common.error': 'Erreur',
    'common.success': 'Succès',
    'common.loading': 'Chargement...',
    'common.later': 'Plus tard',
    'common.now': 'Maintenant',
    'common.close': 'Fermer',

    // Auth (Driver)
    'auth.welcome': 'Chauffeur Partenaire Volta',
    'auth.tagline': 'Générez des revenus à votre rythme à Conakry',
    'auth.driver_login': 'Connexion Chauffeur',
    'auth.apply_to_drive': 'Candidature Chauffeur',
    'auth.become_or_login': 'Devenez chauffeur ou connectez-vous',
    'auth.vehicle_setup': 'Configuration du véhicule',
    'auth.how_drive': 'Comment allez-vous conduire avec nous ?',
    'auth.final_details': 'Dernières formalités',
    'auth.upload_docs': 'Téléchargez les documents requis',
    'auth.enter_phone_sub': 'Entrez votre numéro pour vous connecter.',
    'auth.join_network_sub': 'Rejoignez le réseau Volta.',
    'auth.login_btn': 'Connexion',
    'auth.phone_placeholder': 'Numéro de téléphone (+224...)',
    'auth.send_code': 'Continuer',
    'auth.enter_code_title': 'Entrez le code',
    'auth.enter_code_sub': 'Code de vérification à 4 chiffres envoyé au',
    'auth.verify_btn': 'Vérifier & Continuer',
    'auth.invalid_code': 'Code de vérification invalide',
    'auth.invalid_phone': 'Entrez un numéro de téléphone valide',
    'auth.profile_title': 'Inscription Chauffeur',
    'auth.first_name': 'PRÉNOM',
    'auth.last_name': 'NOM',
    'auth.email': 'ADRESSE E-MAIL',
    'auth.save_profile': 'Soumettre le profil',
    'auth.upload_photo': 'Ajouter une photo de profil',
    'auth.change_photo': 'Changer la photo de profil',
    'auth.complete_profile': 'Compléter le profil',
    'auth.own_vehicle': 'J\'ai mon propre véhicule',
    'auth.company_vehicle': 'Je souhaite un véhicule de flotte',
    'auth.fleet_program': 'Programme Flotte Entreprise',
    'auth.fleet_program_desc': 'Vous postulez pour un véhicule fourni par Volta. Aucun document de véhicule personnel requis. Un véhicule officiel vous sera attribué après examen administratif.',
    'auth.car_make_model': 'MARQUE & MODÈLE DU VÉHICULE',
    'auth.car_make_placeholder': 'ex. Toyota Prius 2018',
    'auth.license_plate': 'IMMATRICULATION',
    'auth.plate_placeholder': 'ex. RC-1234-A',
    'auth.required_docs': 'Documents requis',
    'auth.upload_license': 'Télécharger le permis de conduire',
    'auth.license_uploaded': 'Permis de conduire téléchargé',
    'auth.upload_carte_grise': 'Télécharger la carte grise',
    'auth.carte_grise_uploaded': 'Carte grise téléchargée',
    'auth.finish_setup': 'Finaliser l\'inscription',
    'auth.otp_placeholder': 'Code OTP à 4 chiffres',
    'auth.verify_login': 'Vérifier & Connexion',

    // Driver Dashboard
    'driver.offline': 'HORS LIGNE',
    'driver.online': 'EN LIGNE',
    'driver.go_online': 'PASSER EN LIGNE',
    'driver.go_offline': 'PASSER HORS LIGNE',
    'driver.todays_earnings': "Gains d'aujourd'hui",
    'driver.online_finding': 'En ligne · Recherche de courses...',
    'driver.you_are_offline': 'Vous êtes actuellement hors ligne',
    'driver.tap_go_sub': 'Appuyez sur GO pour recevoir des courses',
    'driver.trips_today': 'Courses du jour',
    'driver.acceptance_rate': 'Acceptation',
    'driver.rating': 'Note',
    'driver.go': 'GO',
    'driver.stop': 'ARRÊT',
    'driver.nav_safety': 'Sécurité',
    'driver.nav_settings': 'Paramètres',
    'driver.nav_promo': 'Promo',

    // Trip Request Modal
    'driver.new_request': 'Nouvelle demande de course !',
    'driver.premium_trip': 'Course Premium',
    'driver.pickup': 'Prise en charge à',
    'driver.destination': 'Destination',
    'driver.estimated_fare': 'Tarif estimé',
    'driver.includes_tip': 'Pourboire estimé inclus',
    'driver.min_away': '{min} min de vous',
    'driver.min_trip': '{min} min de course',
    'driver.customer': 'Client',
    'driver.trips_count': '{count}+ Courses',
    'driver.accept': 'Accepter la course',
    'driver.decline': 'Refuser',

    // Active Trip (Driver)
    'driver.head_to': 'Rejoindre {name}',
    'driver.en_route_passenger': 'En route vers le passager',
    'driver.en_route_dest': 'En route vers la destination',
    'driver.picking_up': 'Prise en charge de {name}',
    'driver.driving': 'Course en cours avec {name}',
    'driver.slide_arrive': 'Glisser pour signaler l\'arrivée',
    'driver.slide_complete': 'Glisser pour terminer la course',
    'driver.arriving_soon': 'Arrivée imminente',
    'driver.en_route_dropoff': 'En route vers la dépose',
    'driver.en_route_pickup': 'En route vers le client',
    'driver.arrived_pickup': 'Je suis arrivé',
    'driver.start_trip': 'Démarrer la course',
    'driver.trip_in_progress': 'Course en cours',
    'driver.navigate': 'Itinéraire',
    'driver.complete_trip': 'Terminer la course',
    'driver.call': 'Appeler le passager',
    'driver.chat': 'Message',
    'driver.ride_ended': 'Course terminée',
    'driver.passenger_paying_cash': 'Le passager paie en espèces',
    'driver.card_payment': 'Paiement par carte (Stripe)',
    'driver.mobile_payment': 'Paiement mobile (Flutterwave)',
    'driver.collect_cash_note': 'Veuillez encaisser les espèces directement auprès du passager, puis appuyez ci-dessous pour confirmer.',
    'driver.passenger_paying_phone': 'Le passager effectue le paiement sur son téléphone. Cet écran sera automatiquement mis à jour.',
    'driver.confirm_collected': 'Confirmer l\'encaissement',
    'driver.confirm_cash_received': 'Confirmer l\'encaissement',
    'driver.cash_received_title': 'Espèces reçues',
    'driver.cash_received_msg': 'Confirmez-vous que le passager vous a payé en espèces ?',
    'driver.yes_confirm_cash': 'Oui, confirmer l\'encaissement',
    'driver.passenger_paid_cash_instead': 'Le passager a payé en espèces',
    'driver.phone_unavailable': 'Numéro indisponible',
    'driver.customer_no_phone': 'Le client n\'a pas renseigné de numéro de téléphone.',
    'driver.call_not_supported': 'Les appels téléphoniques ne peuvent être passés depuis cet appareil.',
    'driver.call_failed': 'Impossible d\'ouvrir le composeur téléphonique.',

    // Menu / Account / Preferences
    'driver.menu_account': 'Compte & Profil',
    'driver.menu_earnings': 'Gains & Portefeuille',
    'driver.menu_vehicle': 'Détails du véhicule',
    'driver.menu_safety': 'Sécurité chauffeur',
    'driver.menu_preferences': 'Préférences',
    'driver.menu_language': 'Langue / Language',
    'driver.menu_support': 'Assistance',
    'driver.menu_logout': 'Se déconnecter',
    'driver.logout_confirm': 'Êtes-vous sûr de vouloir vous déconnecter ?',

    // Cancellation Screen
    'cancel.title': 'Annuler la course',
    'cancel.warning_title': 'Annuler la course ?',
    'cancel.warning_sub': 'L\'annulation de courses peut affecter votre taux d\'annulation et votre éligibilité au statut Volta Pro.',
    'cancel.reason_title': 'Motif de l\'annulation',
    'cancel.reason_not_here': 'Le passager n\'est pas là',
    'cancel.reason_too_many': 'Trop de passagers',
    'cancel.reason_no_seat': 'Pas de siège enfant',
    'cancel.reason_luggage': 'Trop de bagages',
    'cancel.reason_unsafe': 'Je ne me sens pas en sécurité',
    'cancel.reason_vehicle': 'Problème avec le véhicule',
    'cancel.reason_other': 'Autre motif',
    'cancel.confirm_btn': 'Confirmer l\'annulation',
    'cancel.keep_btn': 'Ne pas annuler',

    // Safety Screen
    'safety.title': 'Boîte à outils Sécurité',
    'safety.emergency_title': 'Assistance d\'urgence',
    'safety.emergency_sub': 'Composez le 911 et partagez votre localisation en direct',
    'safety.share_title': 'Partager mon trajet',
    'safety.share_sub': 'Permettez à vos proches de suivre votre itinéraire',
    'safety.setup_btn': 'Configurer',
    'safety.audio_title': 'Enregistrement audio',
    'safety.audio_sub': 'Enregistrez l\'audio pendant les trajets pour votre sécurité',
    'safety.enable_btn': 'Activer',

    // Vehicle & Documents Screen
    'vehicle.title': 'Véhicule & Documents',
    'vehicle.app_rejected': 'Candidature refusée',
    'vehicle.reason_label': 'Motif : {reason}',
    'vehicle.rejection_default': 'Veuillez télécharger des photos lisibles des documents requis.',
    'vehicle.fleet_car': 'Véhicule Flotte Entreprise',
    'vehicle.own_car': 'Véhicule Personnel',
    'vehicle.verified': 'Chauffeur Vérifié',
    'vehicle.rejected': 'Refusé',
    'vehicle.under_review': 'En cours d\'examen',
    'vehicle.fleet_status': 'Statut Flotte Entreprise',
    'vehicle.assigned_car': 'Véhicule attribué :',
    'vehicle.license_plate': 'Immatriculation :',
    'vehicle.color': 'Couleur :',
    'vehicle.queue_note': 'Votre demande est en file d\'attente. Un administrateur vous attribuera un véhicule officiel après examen.',
    'vehicle.doc_verification': 'Vérification des documents',
    'vehicle.driver_license': 'Permis de conduire',
    'vehicle.approved_encrypted': 'Approuvé & Sécurisé',
    'vehicle.submitted_encrypted': 'Soumis (Sécurisé)',
    'vehicle.carte_grise': 'Carte Grise (Immatriculation)',
    'vehicle.fleet_provided': 'Fourni par la Flotte Volta (Non requis)',
    'vehicle.approved': 'Approuvé',
    'vehicle.submitted': 'Soumis',

    // Earnings Screen
    'earnings.title': 'Gains du Chauffeur',
    'earnings.trip_completed': 'Course terminée !',
    'earnings.added_wallet': 'Ajouté à votre portefeuille de gains',
    'earnings.total_balance': 'Solde Total du Portefeuille',
    'earnings.trips_completed_sub': '{count} {trips} effectuées · Bon travail, {name} ! 🎉',
    'earnings.trip_singular': 'course',
    'earnings.trip_plural': 'courses',
    'earnings.rating': 'Note',
    'earnings.completed_rides': 'Courses terminées',

    // Wallet Screen
    'wallet.title': 'Gains & Portefeuille',
    'wallet.available_balance': 'Solde disponible',
    'wallet.cash_out': 'Retirer maintenant',
    'wallet.summary': 'Résumé',
    'wallet.completed_trips': 'Courses terminées',
    'wallet.rating': 'Note',
    'wallet.payout_account': 'Compte de retrait',
    'wallet.registered_phone': 'Numéro de paiement enregistré',
    'wallet.no_phone': 'Aucun numéro enregistré',

    // Preferences Screen
    'preferences.title': 'Préférences de Conduite',
    'preferences.voice_nav': 'Navigation Vocale',
    'preferences.voice_nav_sub': 'Instructions vocales virage par virage',
    'preferences.auto_nav': 'Navigation Automatique',
    'preferences.auto_nav_sub': 'Démarrer automatiquement l\'itinéraire',
    'preferences.receive_black': 'Recevoir Volta Black',
    'preferences.receive_black_sub': 'Accepter les courses de luxe premium',

    // Feedback Screen
    'feedback.title': 'Avis des Passagers',
    'feedback.lifetime_trips': 'Basé sur {count} courses au total',
    'feedback.top_compliments': 'Principaux compliments',
    'feedback.excellent_service': 'Service excellent',
    'feedback.clean_car': 'Voiture très propre',
    'feedback.great_conversation': 'Conversation agréable',
    'feedback.recent_comments': 'Commentaires récents',

    // Promo Screen
    'promo.title': 'Opportunités & Primes',
    'promo.rush_hour': 'Heures de Pointe Matinales',
    'promo.rush_hour_sub': 'Gagnez +25% sur toutes les courses au départ de Kaloum entre 7h et 9h.',
    'promo.weekend_bonus': 'Bonus Week-end',
    'promo.weekend_bonus_sub': 'Effectuez 20 courses ce week-end pour débloquer un bonus de 500 000 GNF.',

    // Support Screen
    'support.title': 'Assistance Chauffeur',
    'support.chat_support': 'Discuter avec l\'Assistance',
    'support.call_priority': 'Ligne Prioritaire',
    'support.help_topics': 'Sujets d\'aide',
    'support.topic_fare': 'Ajustement de tarif',
    'support.topic_account': 'Compte suspendu ou désactivé',
    'support.topic_inspection': 'Contrôle technique du véhicule',
    'support.topic_report': 'Signaler un passager',
    'support.topic_crash': 'Problème technique avec l\'application',

    // Chat Screen
    'chat.passenger_active': 'Passager · Course Active',
    'chat.direct_rider_chat': 'Discussion directe avec le passager',
    'chat.direct_rider_sub': 'Informez votre passager de votre arrivée, du trafic ou confirmez le point de rencontre.',
    'chat.type_message': 'Écrivez un message au passager...',
    'chat.reply_arrived': 'Je suis arrivé au lieu de prise en charge',
    'chat.reply_on_way': 'Je suis en route',
    'chat.reply_traffic': 'Ralentissement dû au trafic, j\'arrive bientôt',
    'chat.reply_outside': 'Je vous attends dehors',
    'chat.reply_okay': 'D\'accord, c\'est noté !',

    // App global alerts
    'app.complete_profile_title': 'Complétez votre profil chauffeur',
    'app.complete_profile_msg': 'Bienvenue sur Volta Chauffeur ! Vos informations de profil sont incomplètes. Veuillez les renseigner pour finaliser la configuration.',
    'app.complete_profile_btn': 'Compléter le profil',
    'app.vehicle_setup_title': 'Configuration du véhicule',
    'app.vehicle_setup_msg': 'Les détails de votre véhicule sont incomplets. Veuillez compléter le profil de votre véhicule et téléverser vos documents.',
    'app.vehicle_setup_btn': 'Configurer le véhicule',
    'app.action_failed': 'Échec de l\'action',
  }
};

let currentLanguage = 'en';

(async () => {
  try {
    const saved = await AsyncStorage.getItem('@volta_language');
    if (saved === 'fr' || saved === 'en') {
      currentLanguage = saved;
    }
  } catch (e) {}
})();

export const getLanguage = () => currentLanguage;

export const setLanguage = async (lang) => {
  if (lang !== 'fr' && lang !== 'en') return;
  currentLanguage = lang;
  try {
    await AsyncStorage.setItem('@volta_language', lang);
  } catch (e) {}
  DeviceEventEmitter.emit('LANGUAGE_CHANGED', lang);
};

export const t = (key, paramsOrFallback = {}) => {
  const langDict = translations[currentLanguage] || translations.en;
  let text = langDict[key] || translations.en[key];

  if (!text) {
    if (typeof paramsOrFallback === 'string') return paramsOrFallback;
    return key;
  }

  if (typeof paramsOrFallback === 'object') {
    Object.keys(paramsOrFallback).forEach((k) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(paramsOrFallback[k]));
    });
  }

  return text;
};

export const promptLanguageSelection = (onSelect) => {
  Alert.alert(
    'Language / Langue',
    'Which language would you like the app to display in?\n\nDans quelle langue souhaitez-vous afficher l\'application ?',
    [
      {
        text: 'English (Anglais)',
        onPress: async () => {
          await setLanguage('en');
          if (onSelect) onSelect('en');
        },
      },
      {
        text: 'Français (French)',
        onPress: async () => {
          await setLanguage('fr');
          if (onSelect) onSelect('fr');
        },
      },
    ],
    { cancelable: false }
  );
};

export const useTranslation = () => {
  const [lang, setLangState] = useState(currentLanguage);

  useEffect(() => {
    const sub = DeviceEventEmitter.addListener('LANGUAGE_CHANGED', (newLang) => {
      setLangState(newLang);
    });
    return () => {
      if (sub && sub.remove) sub.remove();
    };
  }, []);

  return {
    t: (key, params) => t(key, params),
    language: lang,
    isFrench: lang === 'fr',
    setLanguage: (l) => setLanguage(l),
    promptLanguage: (cb) => promptLanguageSelection(cb),
  };
};

export default {
  t,
  getLanguage,
  setLanguage,
  useTranslation,
  promptLanguageSelection,
  LANGUAGES,
  LANGUAGE_OPTIONS,
};
