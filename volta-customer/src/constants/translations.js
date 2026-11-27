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
    'common.manage': 'Manage',
    'common.or': 'or',
    'common.cash': 'Cash',
    'common.card': 'Credit Card',
    'common.mobile_money': 'Mobile Money',
    'common.phone_number': 'Phone Number',
    'common.na': 'N/A',

    // Navigation
    'nav.home': 'Home',
    'nav.rides': 'Rides',
    'nav.wallet': 'Wallet',
    'nav.account': 'Account',

    // Auth
    'auth.welcome': 'Welcome to Volta',
    'auth.tagline': 'Luxury African Ride-Hailing',
    'auth.phone_placeholder': 'Phone number (+224...)',
    'auth.send_code': 'Continue',
    'auth.enter_code_title': 'Enter Code',
    'auth.enter_code_sub': 'We sent a 4-digit verification code to',
    'auth.verify_btn': 'Verify & Continue',
    'auth.invalid_code': 'Invalid verification code',
    'auth.invalid_phone': 'Enter a valid phone number',
    'auth.profile_title': 'Complete Profile',
    'auth.profile_sub': 'Please add your name so drivers can recognize you.',
    'auth.first_name': 'First Name',
    'auth.last_name': 'Last Name',
    'auth.email': 'Email (Optional)',
    'auth.save_profile': 'Save & Continue',
    'auth.network_error': 'Network error. Please check your connection.',

    // Home Screen
    'home.where_to': 'Where to, {name}?',
    'home.where_to_default': 'Where to?',
    'home.airport': 'Airport',
    'home.office': 'Office',
    'home.add_office_title': 'Add Office Address',
    'home.add_office_msg': "You haven't saved your office address yet. Would you like to add it to your saved places now?",
    'home.add_office_btn': 'Add Office',

    // Search Screen
    'search.plan_route': 'Plan Route',
    'search.select_airport': 'Select Airport',
    'search.pickup_placeholder': 'Current Location',
    'search.dropoff_placeholder': 'Enter destination',
    'search.search_airport_placeholder': 'Search airport name...',
    'search.finding_airports': 'Finding nearby airports...',
    'search.searching_terminals': 'Searching international & local terminals',
    'search.no_airports': 'No nearby airports detected',
    'search.type_airport_hint': 'Type your airport destination in the search box above.',
    'search.nearby_airports': 'Nearby Airports',
    'search.saved_places': 'Saved Places',
    'search.recent_places': 'Recent Searches',
    'search.home': 'Home',
    'search.work': 'Work',
    'search.mom': 'Mom',
    'search.set_address_title': 'Set {name} Address',
    'search.set_address_msg': "You haven't set an address for {name} yet. Would you like to add an actual address now?",
    'search.add_address_btn': 'Add Address',

    // Booking Screen
    'booking.route_from': 'Current Location →',
    'booking.calculating': 'Calculating your route',
    'booking.fetching_pricing': 'Fetching live dynamic pricing...',
    'booking.swipe_more': 'Swipe for more',
    'booking.slide_to_book': 'Slide to Book · {name}',
    'booking.payment': 'Payment',
    'booking.payment_method_title': 'Payment Method',
    'booking.payment_method_msg': 'Choose how you want to settle this trip at completion:',
    'booking.pay_flutterwave': 'Flutterwave (GNF Local)',
    'booking.pay_stripe': 'Stripe Card (USD)',
    'booking.pay_cash': 'Cash to Driver (GNF)',
    'booking.bike': 'Bike',
    'booking.bike_desc': 'Fast and cheap way through traffic.',
    'booking.regular': 'Regular',
    'booking.regular_desc': 'Everyday rides for up to 4 people.',
    'booking.suv': 'SUV',
    'booking.suv_desc': 'Extra space for luggage and groups.',
    'booking.delivery': 'Delivery Bike',
    'booking.delivery_desc': 'Quick package delivery across town.',
    'booking.min': 'min',
    'booking.km': 'km',
    'booking.seats': 'Seats',
    'booking.recommended': 'RECOMMENDED',

    // Matching
    'matching.finding_driver': 'Finding your driver...',
    'matching.locating_chauffeur': 'Locating Chauffeur',
    'matching.connecting_to': 'Connecting to {vehicle}...',
    'matching.contacting_fleet': 'Contacting nearby Volta drivers...',
    'matching.cancel': 'Cancel Request',

    // Active Trip (Customer)
    'active.driver_on_way': 'Driver on the way',
    'active.driver_arrived': 'Driver has arrived',
    'active.driver_is_here': 'Driver is here',
    'active.arriving_in': 'Arriving In',
    'active.destination': 'Destination',
    'active.trip_in_progress': 'Trip in progress',
    'active.heading_to': 'Heading to',
    'active.call': 'Call',
    'active.chat': 'Chat',
    'active.safety': 'Safety',
    'active.share_eta': 'Share ETA',
    'active.cancel_ride': 'Cancel Ride',
    'active.phone_unavailable': 'Phone Unavailable',
    'active.driver_no_phone': 'The driver has not provided a phone number.',
    'active.call_not_supported': 'Phone calls cannot be placed directly from this device.',
    'active.call_failed': 'Could not open phone dialer.',
    'active.trip_completed': 'Trip Completed',
    'active.settle_stripe': 'Your chauffeur has arrived. Settle fare via Stripe Card.',
    'active.settle_flutterwave': 'Your chauffeur has arrived. Settle fare via Flutterwave.',
    'active.settle_cash': 'Your chauffeur has arrived. Please settle fare in cash.',
    'active.pay_card_btn': 'Pay {amount} with Card',
    'active.pay_flutterwave_btn': 'Pay {amount} via Flutterwave',
    'active.pay_cash_title': 'Pay Cash to Driver',
    'active.pay_cash_sub': 'Hand {amount} in cash to your driver. They will confirm on their app.',
    'active.switch_payment': 'Switch Payment Method',
    'active.payment_success': 'Payment successful! The trip is now complete.',
    'active.verify_failed': 'Could not verify payment with the server.',
    'active.payment_error': 'Payment was not successful.',

    // Chat
    'chat.driver_title': 'Driver',
    'chat.subtitle': 'Coordinate pickup details or ask any trip-related questions.',
    'chat.placeholder': 'Type a message to your driver...',
    'chat.send': 'Send',
    'chat.empty_title': 'Chat with your driver',
    'chat.empty_sub': 'Coordinate pickup details or ask any trip-related questions.',
    'chat.reply_waiting': "I'm outside waiting",
    'chat.reply_2mins': "Be right there in 2 mins",
    'chat.reply_where': "Where are you?",
    'chat.reply_traffic': "Traffic is heavy here",
    'chat.reply_thanks': "Thanks, see you soon!",

    // Receipt
    'receipt.title': 'Trip Receipt',
    'receipt.completed': 'Ride Complete',
    'receipt.settled_securely': 'Payment settled securely',
    'receipt.vehicle': 'Vehicle',
    'receipt.chauffeur': 'Chauffeur',
    'receipt.total_fare': 'Total Fare',
    'receipt.paid_via': 'Paid via {method}',
    'receipt.fare': 'Total Paid',
    'receipt.done': 'Done',

    // Saved Places Screen
    'places.title': 'Saved Places',
    'places.add_new': 'Add or Update Place',
    'places.name_placeholder': 'Name (e.g. Home, Work, Mom)',
    'places.address_placeholder': 'Address (search or enter location)',
    'places.place_name': 'Place Name (e.g. Gym, Client)',
    'places.address': 'Street Address',
    'places.save': 'Save Address',
    'places.no_places': 'No saved places yet',
    'places.saved_success': 'Address saved successfully!',
    'places.enter_name': 'Please enter a name for the place',
    'places.enter_address': 'Please enter an actual address',
    'places.set_as_dest': 'Set as Destination',
    'places.add_another': 'Add a new place',

    // History & Ride Details
    'history.title': 'Ride History',
    'history.no_rides': 'No rides yet',
    'history.no_rides_sub': 'Your completed and cancelled rides will show here.',
    'ride_detail.title': 'Ride Details',
    'ride_detail.trip_info': 'Trip Information',
    'ride_detail.dropoff': 'Drop-off',
    'ride_detail.date_time': 'Date & Time',
    'ride_detail.payment': 'Payment',
    'ride_detail.total': 'Total',
    'ride_detail.report_issue': 'Report an Issue',

    // Wallet & Payments
    'wallet.title': 'Wallet',
    'wallet.balance': 'Volta Balance',
    'wallet.verified': 'Verified Wallet',
    'wallet.supported_methods': 'Supported Payment Methods',
    'wallet.add_funds': 'Add Funds',
    'wallet.transactions': 'Recent Transactions',
    'wallet.no_transactions': 'No recent transactions',
    'payment.add_title': 'Add Payment Method',
    'payment.mobile_money': 'Mobile Money',
    'payment.credit_card': 'Credit Card',
    'payment.cinetpay_sec': 'Secured by Cinetpay Mobile API',
    'payment.select_provider': 'Select Provider',
    'payment.mobile_number': 'Mobile Number',
    'payment.link_mobile': 'Link Mobile Account',
    'payment.card_number': 'Card Number',
    'payment.expiry': 'Expiry Date',
    'payment.cvv': 'CVV',
    'payment.save_card': 'Save Card',

    // Promotions
    'promo.title': 'Promotions',
    'promo.enter_code': 'Enter Promo Code',
    'promo.apply': 'Apply',
    'promo.active_promotions': 'Active Promotions',
    'promo.sample_title': '50% Off Next 3 Rides',
    'promo.sample_sub': 'Valid until Sep 30, 2026',

    // Settings
    'settings.title': 'Settings',
    'settings.preferences': 'Preferences',
    'settings.push_notif': 'Push Notifications',
    'settings.location_services': 'Location Services',
    'settings.language': 'Language',
    'settings.security': 'Account Security',
    'settings.change_password': 'Change Password',
    'settings.delete_account': 'Delete Account',

    // Support
    'support.title': 'Help & Support',
    'support.live_chat': 'Live Chat',
    'support.call_us': 'Call Us',
    'support.common_issues': 'Common Issues',
    'support.topic_accident': 'I was involved in an accident',
    'support.topic_fare': 'Review my fare or fees',
    'support.topic_lost': 'I lost an item',
    'support.topic_safety': 'Report a safety issue',
    'support.topic_driver': 'My driver was unprofessional',

    // Safety Screen
    'safety.title': 'Safety Toolkit',
    'safety.call_911': 'Call Emergency Services',
    'safety.call_911_sub': 'Share your live location and trip details with 911',
    'safety.share_status': 'Share Trip Status',
    'safety.share_status_sub': 'Send a live tracking link to friends or family',
    'safety.report_issue': 'Report Safety Issue',
    'safety.report_issue_sub': 'Driver is driving unsafely or you feel uncomfortable',

    // Cancellation Screen
    'cancel.title': 'Cancel Trip',
    'cancel.are_you_sure': 'Are you sure?',
    'cancel.warning': 'If you cancel now, you may be charged a 10,000 GNF cancellation fee to compensate the driver for their time.',
    'cancel.why': 'Please tell us why',
    'cancel.reason_too_long': 'Driver is taking too long',
    'cancel.reason_not_moving': "Driver isn't moving",
    'cancel.reason_wrong_pickup': 'Wrong pickup address',
    'cancel.reason_plans_changed': 'My plans changed',
    'cancel.reason_driver_asked': 'Driver asked me to cancel',
    'cancel.reason_other': 'Other',
    'cancel.confirm_btn': 'Confirm Cancellation',
    'cancel.keep_btn': 'No, Keep My Ride',

    // Account Screen
    'account.title': 'Account',
    'account.tier': 'Volta Black Member',
    'account.profile_details': 'Profile Details',
    'account.ride_history': 'Ride History',
    'account.wallet_payments': 'Wallet & Payments',
    'account.promotions': 'Promotions',
    'account.settings': 'Settings',
    'account.support': 'Support',
    'account.language': 'Language / Langue',
    'account.logout': 'Log Out',
    'account.logout_confirm': 'Are you sure you want to log out?',
    'account.permission_denied': 'Please allow photo gallery access to set your profile picture.',
    'account.profile_updated': 'Profile updated successfully!',
    'account.photo_updated': 'Profile photo updated!',

    // App global alerts
    'app.complete_profile_title': 'Complete Your Profile',
    'app.complete_profile_msg': 'Welcome to Volta! Please complete your name and profile details to get the best ride experience.',
    'app.complete_profile_btn': 'Complete Profile',
    'app.no_drivers_found': 'No Drivers Found',
    'app.no_drivers_retry': 'No drivers available at this moment. Please try again in a few minutes.',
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
    'common.manage': 'Gérer',
    'common.or': 'ou',
    'common.cash': 'Espèces',
    'common.card': 'Carte Bancaire',
    'common.mobile_money': 'Mobile Money',
    'common.phone_number': 'Numéro de téléphone',
    'common.na': 'N/D',

    // Navigation
    'nav.home': 'Accueil',
    'nav.rides': 'Trajets',
    'nav.wallet': 'Portefeuille',
    'nav.account': 'Compte',

    // Auth
    'auth.welcome': 'Bienvenue sur Volta',
    'auth.tagline': 'Transport VTC & Mobilité de Luxe',
    'auth.phone_placeholder': 'Numéro de téléphone (+224...)',
    'auth.send_code': 'Continuer',
    'auth.enter_code_title': 'Entrez le code',
    'auth.enter_code_sub': 'Code de vérification à 4 chiffres envoyé au',
    'auth.verify_btn': 'Vérifier & Continuer',
    'auth.invalid_code': 'Code de vérification invalide',
    'auth.invalid_phone': 'Entrez un numéro de téléphone valide',
    'auth.profile_title': 'Complétez votre profil',
    'auth.profile_sub': 'Ajoutez votre nom pour que les chauffeurs puissent vous identifier.',
    'auth.first_name': 'Prénom',
    'auth.last_name': 'Nom de famille',
    'auth.email': 'Adresse e-mail (Optionnel)',
    'auth.save_profile': 'Enregistrer & Continuer',
    'auth.network_error': 'Erreur réseau. Vérifiez votre connexion internet.',

    // Home Screen
    'home.where_to': 'Où allez-vous, {name} ?',
    'home.where_to_default': 'Où allez-vous ?',
    'home.airport': 'Aéroport',
    'home.office': 'Bureau',
    'home.add_office_title': 'Ajouter l\'adresse du bureau',
    'home.add_office_msg': "Vous n'avez pas encore enregistré l'adresse de votre bureau. Souhaitez-vous l'ajouter maintenant ?",
    'home.add_office_btn': 'Ajouter le bureau',

    // Search Screen
    'search.plan_route': 'Planifier l\'itinéraire',
    'search.select_airport': 'Sélectionner l\'aéroport',
    'search.pickup_placeholder': 'Position actuelle',
    'search.dropoff_placeholder': 'Entrez votre destination',
    'search.search_airport_placeholder': 'Rechercher un aéroport...',
    'search.finding_airports': 'Recherche des aéroports à proximité...',
    'search.searching_terminals': 'Recherche des terminaux nationaux et internationaux',
    'search.no_airports': 'Aucun aéroport détecté à proximité',
    'search.type_airport_hint': 'Saisissez le nom de votre aéroport dans la barre de recherche ci-dessus.',
    'search.nearby_airports': 'Aéroports à proximité',
    'search.saved_places': 'Lieux enregistrés',
    'search.recent_places': 'Recherches récentes',
    'search.home': 'Domicile',
    'search.work': 'Travail / Bureau',
    'search.mom': 'Maman',
    'search.set_address_title': 'Définir l\'adresse de {name}',
    'search.set_address_msg': "Vous n'avez pas encore défini d'adresse pour {name}. Souhaitez-vous l'ajouter maintenant ?",
    'search.add_address_btn': 'Ajouter une adresse',

    // Booking Screen
    'booking.route_from': 'Position actuelle →',
    'booking.calculating': 'Calcul de votre itinéraire',
    'booking.fetching_pricing': 'Tarification dynamique en direct...',
    'booking.swipe_more': 'Glissez pour voir plus',
    'booking.slide_to_book': 'Glisser pour commander · {name}',
    'booking.payment': 'Paiement',
    'booking.payment_method_title': 'Moyen de paiement',
    'booking.payment_method_msg': 'Choisissez le mode de règlement de votre course :',
    'booking.pay_flutterwave': 'Flutterwave (GNF Local)',
    'booking.pay_stripe': 'Carte Bancaire Stripe (USD)',
    'booking.pay_cash': 'Espèces au chauffeur (GNF)',
    'booking.bike': 'Moto',
    'booking.bike_desc': 'Le moyen le plus rapide d\'éviter les embouteillages.',
    'booking.regular': 'Standard',
    'booking.regular_desc': 'Courses confortables au quotidien jusqu\'à 4 passagers.',
    'booking.suv': 'SUV Prestige',
    'booking.suv_desc': 'Espace supplémentaire pour bagages et déplacements en groupe.',
    'booking.delivery': 'Livraison Moto',
    'booking.delivery_desc': 'Livraison express de plis et colis à travers la ville.',
    'booking.min': 'min',
    'booking.km': 'km',
    'booking.seats': 'Places',
    'booking.recommended': 'RECOMMANDÉ',

    // Matching
    'matching.finding_driver': 'Recherche d\'un chauffeur...',
    'matching.locating_chauffeur': 'Recherche d\'un chauffeur',
    'matching.connecting_to': 'Connexion à {vehicle}...',
    'matching.contacting_fleet': 'Connexion avec les chauffeurs Volta à proximité...',
    'matching.cancel': 'Annuler la demande',

    // Active Trip (Customer)
    'active.driver_on_way': 'Chauffeur en route',
    'active.driver_arrived': 'Le chauffeur est arrivé',
    'active.driver_is_here': 'Le chauffeur est arrivé',
    'active.arriving_in': 'Arrivée dans',
    'active.destination': 'Destination',
    'active.trip_in_progress': 'Course en cours',
    'active.heading_to': 'En route vers',
    'active.call': 'Appeler',
    'active.chat': 'Message',
    'active.safety': 'Sécurité',
    'active.share_eta': 'Partager l\'ETA',
    'active.cancel_ride': 'Annuler la course',
    'active.phone_unavailable': 'Numéro indisponible',
    'active.driver_no_phone': 'Le chauffeur n\'a pas renseigné de numéro de téléphone.',
    'active.call_not_supported': 'Les appels téléphoniques ne peuvent être passés depuis cet appareil.',
    'active.call_failed': 'Impossible d\'ouvrir le composeur téléphonique.',
    'active.trip_completed': 'Course terminée',
    'active.settle_stripe': 'Votre chauffeur est arrivé. Réglez par carte bancaire Stripe.',
    'active.settle_flutterwave': 'Votre chauffeur est arrivé. Réglez par Flutterwave.',
    'active.settle_cash': 'Votre chauffeur est arrivé. Veuillez régler le montant en espèces.',
    'active.pay_card_btn': 'Payer {amount} par Carte',
    'active.pay_flutterwave_btn': 'Payer {amount} via Flutterwave',
    'active.pay_cash_title': 'Paiement en espèces au chauffeur',
    'active.pay_cash_sub': 'Remettez {amount} en espèces à votre chauffeur. Il confirmera sur son application.',
    'active.switch_payment': 'Changer de mode de paiement',
    'active.payment_success': 'Paiement réussi ! Votre course est terminée.',
    'active.verify_failed': 'Impossible de vérifier le paiement avec le serveur.',
    'active.payment_error': 'Le paiement n\'a pas pu être validé.',

    // Chat
    'chat.driver_title': 'Chauffeur',
    'chat.subtitle': 'Coordonnez les détails de prise en charge ou posez vos questions.',
    'chat.placeholder': 'Écrivez un message au chauffeur...',
    'chat.send': 'Envoyer',
    'chat.empty_title': 'Discutez avec votre chauffeur',
    'chat.empty_sub': 'Coordonnez les détails de prise en charge ou posez vos questions.',
    'chat.reply_waiting': "Je vous attends dehors",
    'chat.reply_2mins': "J'arrive dans 2 minutes",
    'chat.reply_where': "Où êtes-vous ?",
    'chat.reply_traffic': "Embouteillages importants ici",
    'chat.reply_thanks': "Merci, à tout de suite !",

    // Receipt
    'receipt.title': 'Reçu de course',
    'receipt.completed': 'Course terminée',
    'receipt.settled_securely': 'Paiement sécurisé et confirmé',
    'receipt.vehicle': 'Véhicule',
    'receipt.chauffeur': 'Chauffeur',
    'receipt.total_fare': 'Montant total',
    'receipt.paid_via': 'Payé via {method}',
    'receipt.fare': 'Montant total payé',
    'receipt.done': 'Terminé',

    // Saved Places Screen
    'places.title': 'Lieux enregistrés',
    'places.add_new': 'Ajouter ou modifier un lieu',
    'places.name_placeholder': 'Nom (ex. Domicile, Travail, Bureau)',
    'places.address_placeholder': 'Adresse (rechercher ou saisir)',
    'places.place_name': 'Nom du lieu (ex. Salle de sport, Bureau)',
    'places.address': 'Adresse ou quartier',
    'places.save': 'Enregistrer l\'adresse',
    'places.no_places': 'Aucun lieu enregistré pour le moment',
    'places.saved_success': 'Adresse enregistrée avec succès !',
    'places.enter_name': 'Veuillez saisir un nom pour ce lieu',
    'places.enter_address': 'Veuillez saisir une adresse valide',
    'places.set_as_dest': 'Définir comme destination',
    'places.add_another': 'Ajouter un nouveau lieu',

    // History & Ride Details
    'history.title': 'Historique des trajets',
    'history.no_rides': 'Aucun trajet effectué',
    'history.no_rides_sub': 'Vos courses terminées et annulées apparaîtront ici.',
    'ride_detail.title': 'Détails du trajet',
    'ride_detail.trip_info': 'Informations sur la course',
    'ride_detail.dropoff': 'Destination finale',
    'ride_detail.date_time': 'Date et heure',
    'ride_detail.payment': 'Paiement',
    'ride_detail.total': 'Total',
    'ride_detail.report_issue': 'Signaler un problème',

    // Wallet & Payments
    'wallet.title': 'Portefeuille',
    'wallet.balance': 'Solde Volta',
    'wallet.verified': 'Portefeuille Vérifié',
    'wallet.supported_methods': 'Modes de paiement acceptés',
    'wallet.add_funds': 'Recharger le compte',
    'wallet.transactions': 'Transactions récentes',
    'wallet.no_transactions': 'Aucune transaction récente',
    'payment.add_title': 'Ajouter un moyen de paiement',
    'payment.mobile_money': 'Mobile Money',
    'payment.credit_card': 'Carte Bancaire',
    'payment.cinetpay_sec': 'Sécurisé par Cinetpay Mobile API',
    'payment.select_provider': 'Sélectionner l\'opérateur',
    'payment.mobile_number': 'Numéro de téléphone',
    'payment.link_mobile': 'Lier le compte Mobile Money',
    'payment.card_number': 'Numéro de carte',
    'payment.expiry': 'Date d\'expiration',
    'payment.cvv': 'CVV',
    'payment.save_card': 'Enregistrer la carte',

    // Promotions
    'promo.title': 'Promotions',
    'promo.enter_code': 'Entrez le code promo',
    'promo.apply': 'Appliquer',
    'promo.active_promotions': 'Promotions actives',
    'promo.sample_title': '50% de réduction sur vos 3 prochaines courses',
    'promo.sample_sub': 'Valable jusqu\'au 30 sept. 2026',

    // Settings
    'settings.title': 'Paramètres',
    'settings.preferences': 'Préférences',
    'settings.push_notif': 'Notifications Push',
    'settings.location_services': 'Services de localisation',
    'settings.language': 'Langue',
    'settings.security': 'Sécurité du compte',
    'settings.change_password': 'Changer le mot de passe',
    'settings.delete_account': 'Supprimer le compte',

    // Support
    'support.title': 'Assistance & Support',
    'support.live_chat': 'Discussion en direct',
    'support.call_us': 'Nous appeler',
    'support.common_issues': 'Questions fréquentes',
    'support.topic_accident': 'J\'ai été impliqué dans un accident',
    'support.topic_fare': 'Vérifier mon tarif ou mes frais',
    'support.topic_lost': 'J\'ai oublié un objet',
    'support.topic_safety': 'Signaler un problème de sécurité',
    'support.topic_driver': 'Comportement du chauffeur inapproprié',

    // Safety Screen
    'safety.title': 'Boîte à outils Sécurité',
    'safety.call_911': 'Appeler les services d\'urgence',
    'safety.call_911_sub': 'Partagez votre position en direct et les détails du trajet',
    'safety.share_status': 'Partager l\'état de la course',
    'safety.share_status_sub': 'Envoyez un lien de suivi en direct à vos proches',
    'safety.report_issue': 'Signaler un problème de sécurité',
    'safety.report_issue_sub': 'Conduite imprudente ou inconfort durant le trajet',

    // Cancellation Screen
    'cancel.title': 'Annuler la course',
    'cancel.are_you_sure': 'Êtes-vous sûr ?',
    'cancel.warning': 'Si vous annulez maintenant, des frais d\'annulation de 10 000 GNF peuvent être appliqués pour dédommager le chauffeur.',
    'cancel.why': 'Dites-nous pourquoi',
    'cancel.reason_too_long': 'Le chauffeur met trop de temps',
    'cancel.reason_not_moving': 'Le chauffeur ne se déplace pas',
    'cancel.reason_wrong_pickup': 'Mauvaise adresse de prise en charge',
    'cancel.reason_plans_changed': 'Mes plans ont changé',
    'cancel.reason_driver_asked': 'Le chauffeur m\'a demandé d\'annuler',
    'cancel.reason_other': 'Autre motif',
    'cancel.confirm_btn': 'Confirmer l\'annulation',
    'cancel.keep_btn': 'Non, conserver ma course',

    // Account Screen
    'account.title': 'Compte',
    'account.tier': 'Membre Volta Black',
    'account.profile_details': 'Détails du profil',
    'account.ride_history': 'Historique des courses',
    'account.wallet_payments': 'Portefeuille & Paiements',
    'account.promotions': 'Promotions',
    'account.settings': 'Paramètres',
    'account.support': 'Assistance & Support',
    'account.language': 'Langue / Language',
    'account.logout': 'Se déconnecter',
    'account.logout_confirm': 'Êtes-vous sûr de vouloir vous déconnecter ?',
    'account.permission_denied': 'Veuillez autoriser l\'accès à votre galerie photo pour définir votre photo de profil.',
    'account.profile_updated': 'Profil mis à jour avec succès !',
    'account.photo_updated': 'Photo de profil mise à jour !',

    // App global alerts
    'app.complete_profile_title': 'Complétez votre profil',
    'app.complete_profile_msg': 'Bienvenue sur Volta ! Veuillez renseigner votre nom pour une meilleure expérience.',
    'app.complete_profile_btn': 'Compléter le profil',
    'app.no_drivers_found': 'Aucun chauffeur disponible',
    'app.no_drivers_retry': 'Aucun chauffeur n\'est disponible actuellement. Veuillez réessayer dans quelques instants.',
  }
};

let currentLanguage = 'en';

// Initialize language from storage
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
