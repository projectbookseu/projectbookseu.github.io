/* Project Books — Cyprus site · EN / EL · vanilla JS, no dependencies */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  /* ───────── content: books ───────── */
  const pg = (dir, list) => list.map(([n, en, el]) => ({ src: `assets/img/${dir}/${n}.webp`, th: `assets/img/${dir}/${n}-k.webp`, en, el }));
  const BOOKS = {
    region: {
      no: 'No. 01', pdf: 'files/Cyprus-Region-Book.pdf',
      title: { en: 'Region Book · Cyprus', el: 'Βιβλίο Περιοχών · Κύπρος' },
      pages: pg('book', [
        ['01', 'Cover', 'Εξώφυλλο'],
        ['03', 'Six regions, one island · map', 'Έξι περιοχές, ένα νησί · χάρτης'],
        ['04', 'Larnaca · chapter opener', 'Λάρνακα · άνοιγμα κεφαλαίου'],
        ['05', 'Larnaca · the seafront', 'Λάρνακα · η παραλία'],
        ['06', 'Larnaca · fact sheet', 'Λάρνακα · δελτίο στοιχείων'],
        ['08', 'Paphos · the harbour', 'Πάφος · το λιμάνι'],
        ['11', 'Limassol · the Molos', 'Λεμεσός · ο Μόλος'],
        ['17', 'Ayia Napa · the harbour', 'Αγία Νάπα · το λιμάνι'],
        ['20', 'Troodos · the villages', 'Τρόοδος · τα χωριά'],
        ['22', 'Six regions compared', 'Σύγκριση των έξι περιοχών']
      ])
    },
    brochure: {
      no: 'No. 03', pdf: 'files/Cyprus-Region-Brochure.pdf',
      title: { en: 'Region Brochure', el: 'Φυλλάδιο Περιοχών' },
      pages: pg('brochure', [
        ['01', 'Outside · map, services, cover', 'Εξωτερικά · χάρτης, υπηρεσίες, εξώφυλλο'],
        ['02', 'Inside · six regions', 'Εσωτερικά · έξι περιοχές'],
        ['03', 'Cover and back · QR, stamp panel', 'Εξώφυλλο και πίσω όψη · QR, χώρος σφραγίδας'],
        ['04', 'Four regions, up close', 'Τέσσερις περιοχές, από κοντά']
      ])
    },
    listing: {
      no: 'No. 04', pdf: { en: 'files/Listing-Kit-Sample-EN.pdf', el: 'files/Listing-Kit-Sample-EL.pdf' },
      title: { en: 'Listing Kit · example', el: 'Listing Kit · παράδειγμα' },
      pages: pg('listing', [
        ['01', 'Cover · the layout', 'Εξώφυλλο · η διαρρύθμιση'],
        ['03', 'The plan, furnished to scale', 'Η κάτοψη, επιπλωμένη υπό κλίμακα'],
        ['02', 'Will it fit? · location and viewing', 'Χωράει; · τοποθεσία και επίσκεψη']
      ])
    },
    catalogue: {
      no: 'No. 02', pdf: 'files/Example-Project-Catalogue.pdf',
      title: { en: 'Project Book · example', el: 'Βιβλίο Έργου · παράδειγμα' },
      pages: pg('catalogue', [
        ['01', 'Cover', 'Εξώφυλλο'],
        ['02', 'Contents', 'Περιεχόμενα'],
        ['03', 'The site at a glance', 'Το οικόπεδο με μια ματιά'],
        ['04', 'Location · town and coast', 'Τοποθεσία · πόλη και ακτή'],
        ['07', 'The 2-bed corner flat · a day at home', 'Γωνιακό διαμέρισμα 2 υπν. · μια μέρα στο σπίτι'],
        ['09', 'A window facing two ways', 'Ένα παράθυρο με δύο όψεις'],
        ['16', 'The 1-bed flat', 'Το διαμέρισμα 1 υπν.'],
        ['22', 'For living in and for investing', 'Για κατοικία και για επένδυση'],
        ['27', 'Typical floor plan', 'Κάτοψη τυπικού ορόφου'],
        ['29', 'Eight flat types at a glance', 'Οκτώ τύποι διαμερισμάτων με μια ματιά'],
        ['30', 'Type A · room by room', 'Τύπος A · δωμάτιο προς δωμάτιο'],
        ['38', 'The project in numbers', 'Το έργο σε αριθμούς']
      ])
    }
  };

  /* ───────── i18n (EN in markup, EL here) ───────── */
  const EL = {
    'skip': 'Μετάβαση στο περιεχόμενο',
    'nav.work': 'Έργα', 'nav.studies': 'Μελέτες', 'nav.services': 'Υπηρεσίες', 'nav.method': 'Μέθοδος', 'nav.studio': 'Στούντιο', 'nav.cta': 'Ξεκινήστε ένα έργο', 'nav.menu': 'Μενού',
    'hero.eyebrow': 'Βιβλία ακινήτων &amp; υλικό πωλήσεων · Κύπρος',
    'hero.title': 'Λέμε την ιστορία του έργου σας <em>στη σωστή γλώσσα.</em>',
    'hero.lead': 'Το Project Books μετατρέπει σχέδια, απεικονίσεις και στοιχεία σε καταλόγους που ο αγοραστής διαβάζει ως την τελευταία σελίδα — και σε υλικό που η ομάδα πωλήσεών σας στέλνει μετά από κάθε επίσκεψη.',
    'hero.cta1': 'Δείτε τη δουλειά μας', 'hero.cta2': 'Ξεκινήστε ένα έργο',
    'hero.f1t': 'Εκδόσεις', 'hero.f1d': 'English · Ελληνικά · +4',
    'hero.f2t': 'Αναλαμβάνουμε τώρα', 'hero.f2d': 'Λάρνακα · Πάφος · Λεμεσός',
    'hero.cap': 'Βιβλίο Περιοχών · Κύπρος',
    'toc.title': 'Περιεχόμενα', 'toc.note': 'Κάθε έργο παίρνει όσες σελίδες χρειάζεται η ιστορία του. Αυτός ο ιστότοπος έχει οκτώ κεφάλαια.',
    'toc.1': 'Επιλεγμένα έργα', 'toc.2': 'Μια σελίδα, εξηγημένη', 'toc.3': 'Μελέτες ιδέας', 'toc.4': 'Τι φτιάχνουμε', 'toc.5': 'Γλώσσες', 'toc.6': 'Μέθοδος', 'toc.7': 'Στούντιο', 'toc.8': 'Ξεκινήστε ένα έργο',
    'work.eyebrow': 'Κεφάλαιο I · Επιλεγμένα έργα', 'work.title': 'Διαβάστε το <em>πριν ρωτήσετε.</em>',
    'work.lead': 'Ανοίξτε οποιοδήποτε βιβλίο και γυρίστε τις σελίδες μόνοι σας. Όλα είναι δική μας δουλειά· όπου εμφανίζεται πραγματικό έργο, το όνομα της μάρκας έχει αφαιρεθεί.',
    'work.read': 'Ανάγνωση', 'work.view': 'Προβολή', 'work.inbrowser': 'Ανάγνωση online', 'work.pdf': 'PDF', 'work.concept': 'Μελέτη ιδέας',
    'work.b1.t': 'Βιβλίο Περιοχών · Κύπρος',
    'work.b1.d': 'Έξι περιοχές, έξι διαφορετικοί τρόποι ζωής. Οριζόντιος ηλεκτρονικός κατάλογος 24 σελίδων για επενδυτές και αγοραστές που συγκρίνουν πού να ζήσουν: χάρτες, μετρημένες αποστάσεις, δελτία στοιχείων και σύγκριση δίπλα δίπλα.',
    'spec.format': 'Μορφή', 'spec.inside': 'Περιέχει', 'spec.edition': 'Έκδοση',
    'work.b1.f': 'Οριζόντιος e-κατάλογος · 24 σελ.', 'work.b1.i': 'Χάρτες, αποστάσεις, δελτία, σύγκριση', 'work.b1.e': 'Αγγλικά · περιεχόμενα με συνδέσμους',
    'work.b5.f': 'Οριζόντιος e-κατάλογος · 39 σελ.', 'work.b5.i': 'Χάρτης τοποθεσίας, τύποι διαμερισμάτων, κατόψεις, στοιχεία έργου', 'work.b5.e': 'Αγγλικά · χωρίς το όνομα της μάρκας',
    'work.b2.t': 'Φυλλάδιο Περιοχών',
    'work.b2.d': 'Το κομμάτι του βιβλίου που μένει στο χέρι του αγοραστή μετά τη συνάντηση. Τρίπτυχο Α4, έτοιμο για εκτύπωση, με QR που οδηγεί στο πλήρες βιβλίο και χώρο για τη σφραγίδα του γραφείου.',
    'work.b6.t': 'Listing Kit · παράδειγμα',
    'work.b6.d': 'Ένα διαμέρισμα, τέσσερις σελίδες, με τη μάρκα του γραφείου. Κάθε δωμάτιο μετρημένο, η κάτοψη επιπλωμένη υπό κλίμακα: οι ερωτήσεις της επίσκεψης απαντημένες πριν κλειστεί καν.',
    'sv.2.ex': 'Δείτε ένα παράδειγμα φακέλου',
    'work.b5.t': 'Βιβλίο Έργου · παράδειγμα',
    'work.b5.d': 'Βιβλίο οικιστικού έργου, χωρίς το όνομα της μάρκας. Χάρτης τοποθεσίας, η καθημερινή ζωή στα σπίτια, κάθε τύπος διαμερίσματος ξανασχεδιασμένος και συγκριτικά, και το έργο σε αριθμούς.',
    'work.b3.t': 'Δύο βεράντες, ένα τραπέζι', 'work.b3.d': 'Ποια βεράντα χωράει πραγματικά τέσσερα άτομα; Ίδια κλίμακα, μετρημένος χώρος, στα αγγλικά και στα ελληνικά.',
    'work.b4.t': 'Διαθεσιμότητα με μια ματιά', 'work.b4.d': 'Ένα διαδραστικό κτίριο: επιλέξτε όροφο, φιλτράρετε ανά υπνοδωμάτια, ανοίξτε ένα σπίτι.',
    'page.eyebrow': 'Κεφάλαιο II · Μια σελίδα, εξηγημένη', 'page.title': 'Κάθε σελίδα έχει <em>μία δουλειά.</em>',
    'page.lead': 'Ένα δελτίο στοιχείων από το Βιβλίο Περιοχών. Πατήστε τα σημάδια για να δείτε γιατί βρίσκεται εκεί κάθε στοιχείο — η ίδια σκέψη μπαίνει σε κάθε βιβλίο έργου.',
    'page.n1t': 'Αριθμοί, όχι επίθετα', 'page.n1d': '47 km, περίπου 45 λεπτά. Οι αγοραστές συγκρίνουν αποστάσεις· το «κοντά στο αεροδρόμιο» δεν τους λέει τίποτα.',
    'page.n2t': 'Η πηγή είναι γραμμένη', 'page.n2d': 'Μετρημένο από το κέντρο της πόλης. Σε ένα βιβλίο έργου, κάθε απόσταση μετριέται από το ίδιο το οικόπεδο.',
    'page.n3t': 'Ο αγοραστής βρίσκει τον εαυτό του', 'page.n3d': 'Όσοι ταξιδεύουν συχνά, όσοι αγοράζουν πρώτη φορά, η μακροχρόνια ενοικίαση. Κάθε αναγνώστης βλέπει ποια γραμμή αφορά τον ίδιο.',
    'page.n4t': 'Ένα επιχείρημα για επανάληψη', 'page.n4d': 'Κάθε δελτίο κλείνει με τη μία φράση που η ομάδα πωλήσεων πρέπει να πει δυνατά στην επίσκεψη.',
    'page.n5t': 'Πάντα προσανατολισμένοι', 'page.n5d': 'Ο ίδιος χάρτης του νησιού επιστρέφει σε κάθε κεφάλαιο, ώστε ο αναγνώστης να μη χάνει το νήμα στις 24 σελίδες.',
    'st.eyebrow': 'Κεφάλαιο III · Μελέτες ιδέας', 'st.title': 'Βοηθήστε τον αγοραστή να <em>αποφασίσει,</em> όχι μόνο να θαυμάσει.',
    'st.lead': 'Δύο μέθοδοι που χρησιμοποιούμε όταν ένα έργο έχει πολλά παρόμοια σπίτια. Οι κατόψεις, οι μονάδες και τα νούμερα παρακάτω είναι φανταστικά, σχεδιασμένα από το Project Books για να δείξουν την ιδέα — δεν είναι έργο πελάτη.',
    'st.a.toggle': 'Καρέκλες τραβηγμένες πίσω', 'st.a.fine': 'Και οι δύο κατόψεις στην ίδια κλίμακα. Τραπέζι 140 × 80 cm, 60 cm χώρος για καρέκλα σε κάθε πλευρά. Σε ένα πραγματικό βιβλίο, ανοίγματα θυρών, κολόνες και καθαρές διαστάσεις προέρχονται μόνο από εγκεκριμένα σχέδια.',
    'st.b.q': 'Ποια σπίτια στην πλευρά της θάλασσας είναι ακόμη διαθέσιμα;', 'st.b.a': 'Ένα φανταστικό εξαώροφο κτίριο με τέσσερα σπίτια ανά όροφο. Φιλτράρετε και διαλέξτε ένα σπίτι πάνω στο μοντέλο.',
    'st.b.all': 'Όλα', 'st.b.b1': '1 υπν.', 'st.b.b2': '2 υπν.', 'st.b.b3': '3 υπν.', 'st.b.free': 'Μόνο διαθέσιμα',
    'st.b.empty': 'Επιλέξτε ένα σπίτι στο κτίριο.', 'st.b.l1': 'Διαθέσιμο', 'st.b.l2': 'Κρατημένο', 'st.b.l3': 'Πωλημένο',
    'sv.eyebrow': 'Κεφάλαιο IV · Τι φτιάχνουμε', 'sv.title': 'Τρεις τρόποι να ξεκινήσετε. <em>Ένα επίπεδο.</em>',
    'sv.lead': 'Ξεκινήστε με ένα μόνο ακίνητο ή αναθέστε ολόκληρο το βιβλίο. Κάθε προσφορά ορίζεται σταθερά πριν ξεκινήσει η δουλειά, σε ευρώ.',
    'sv.1.t': 'Το Βιβλίο Έργου', 'sv.1.s': 'Για κατασκευαστές που λανσάρουν ή επαναπροωθούν ένα έργο', 'sv.1.tag': 'Βασική',
    'sv.1.d': 'Τα σχέδια, οι απεικονίσεις και τα τεχνικά σας στοιχεία γίνονται μια ιστορία πώλησης: τοποθεσία, καθημερινή ζωή, τύποι κατοικιών και τεχνική περίληψη, με τη σειρά που ρωτούν οι αγοραστές. Όσες σελίδες χρειάζεται το έργο — δεκαπέντε ή σαράντα πέντε.',
    'sv.1.l1': 'Αφήγηση, σελιδοποίηση και κείμενα', 'sv.1.l2': 'Κεφάλαιο τοποθεσίας με μετρημένες αποστάσεις', 'sv.1.l3': 'Κατόψεις ξανασχεδιασμένες για σαφήνεια, δωμάτιο προς δωμάτιο', 'sv.1.l4': 'Συγκρίσεις μεταξύ παρόμοιων τύπων κατοικιών', 'sv.1.l5': 'Αγγλική και ελληνική έκδοση, PDF για κινητό',
    'sv.2.t': 'Το Πακέτο Αγγελίας', 'sv.2.s': 'Για μεσιτικά γραφεία που πουλούν ένα μεμονωμένο ακίνητο', 'sv.2.tag': 'Εισαγωγική',
    'sv.2.d': 'Ένα ακίνητο, σωστά παρουσιασμένο. Ένας σύντομος φάκελος πώλησης που ο σύμβουλός σας στέλνει στο WhatsApp μετά την επίσκεψη, με τη δική σας μάρκα, μαζί με κείμενο για τις πλατφόρμες αγγελιών και υλικό για Instagram.',
    'sv.2.l1': 'Τετρασέλιδος φάκελος πώλησης, EN + EL', 'sv.2.l2': 'Κείμενο αγγελίας και κάρτα PDF μίας σελίδας', 'sv.2.l3': 'Τρεις εικόνες ψηφιακής επίπλωσης, με σαφή σήμανση', 'sv.2.l4': 'Ένα carousel για Instagram',
    'sv.3.t': 'Η Διαδραστική Παρουσίαση', 'sv.3.s': 'Για έργα με πολλά σπίτια προς επιλογή', 'sv.3.tag': 'Προχωρημένη',
    'sv.3.d': 'Ένα τρισδιάστατο μοντέλο του κτιρίου σας που λειτουργεί στον browser, φτιαγμένο από τα αρχιτεκτονικά σχέδια. Ο αγοραστής επιλέγει όροφο, φιλτράρει σπίτια, συγκρίνει δύο και μοιράζεται την επιλογή του· η ομάδα σας ενημερώνει διαθεσιμότητα και τιμές από ένα υπολογιστικό φύλλο.',
    'sv.3.l1': 'Περιστρεφόμενο κτίριο, όροφο προς όροφο', 'sv.3.l2': 'Φίλτρα ανά τύπο, όροφο, προσανατολισμό και εμβαδόν', 'sv.3.l3': 'Κατόψεις, εμβαδά δωματίων και εσωτερικές εικόνες ανά σπίτι', 'sv.3.l4': 'Μελέτη ήλιου και σκιάς, λειτουργεί σε κινητά', 'sv.3.l5': 'Φιλοξενία και ενημερώσεις διαθεσιμότητας, με μηνιαία χρέωση',
    'sv.x.t': 'Επίσης, μαζί με ένα βιβλίο', 'sv.x.1': 'Ψηφιακή επίπλωση · 3 εικόνες', 'sv.x.2': 'Βελτίωση φωτογραφιών', 'sv.x.3': 'Κείμενο αγγελίας &amp; κάρτα PDF', 'sv.x.4': 'Instagram · 3 carousels', 'sv.x.5': 'Φυλλάδιο έτοιμο για εκτύπωση', 'sv.x.q': 'κατόπιν αιτήματος', 'sv.x.6': 'Οδηγοί περιοχής &amp; τοποθεσίας',
    'sv.x.note': 'Οι τιμές ιδρυτικού πελάτη ισχύουν για τους τρεις πρώτους πελάτες μας στην Κύπρο, με αντάλλαγμα την άδεια να δείξουμε τη δουλειά και μια σύντομη αξιολόγηση, αν μείνετε ικανοποιημένοι. Οι τιμές δεν περιλαμβάνουν ΦΠΑ και περιλαμβάνουν δύο κύκλους διορθώσεων. Κάθε προσφορά ορίζεται σταθερά μετά από ένα σύντομο τηλεφώνημα.',
    'sv.from': 'από', 'sv.pf': 'Ιδρυτικός πελάτης', 'sv.ps': 'Κανονική',
    'sv.1.r1': '8 σελίδες', 'sv.1.r2': '12–16 σελίδες', 'sv.1.r3': '30–45 σελίδες', 'sv.1.r4': 'Κάθε επιπλέον γλώσσα',
    'lg.price': 'Τα αγγλικά και τα ελληνικά περιλαμβάνονται. Κάθε επιπλέον γλώσσα, ανά έκδοση: Βιβλίο Έργου από <span data-eur="120">120 €</span>, Πακέτο Αγγελίας <span data-eur="80">80 €</span>, φυλλάδιο <span data-eur="60">60 €</span>, Διαδραστική Παρουσίαση <span data-eur="190">190 €</span>, σετ Instagram <span data-eur="40">40 €</span>. Γραφές από δεξιά προς αριστερά +<span data-eur="100">100 €</span>. Τιμές ιδρυτικού πελάτη, χωρίς ΦΠΑ.',
    'sv.2.r0': 'Πιλοτικό · πρώτος φάκελος, μία φορά', 'sv.2.r1': 'Πακέτο Αγγελίας',
    'sv.3.r1': 'Ένα κτίριο, έως 40 σπίτια', 'sv.3.r2': 'Φιλοξενία &amp; ενημερώσεις, μηνιαία',
    'sv.k.t': 'Ή ως πακέτο',
    'sv.k1.t': 'Launch', 'sv.k1.s': 'Για έργα με 6–20 σπίτια', 'sv.k1.d': 'Βιβλίο Έργου 12–16 σελίδων, φυλλάδιο έτοιμο για εκτύπωση και τρία carousels για Instagram, φθηνότερα από ό,τι αν τα αγοράζατε χωριστά.',
    'sv.k2.t': 'Flagship', 'sv.k2.s': 'Για έργα με είκοσι σπίτια και άνω', 'sv.k2.d': 'Ολόκληρο το Βιβλίο Έργου, η Διαδραστική Παρουσίαση, φυλλάδιο και τρία carousels για Instagram.',
    'lg.eyebrow': 'Κεφάλαιο V · Γλώσσες', 'lg.title': 'Ένα βιβλίο. <em>Στη γλώσσα κάθε αγοραστή.</em>',
    'lg.lead': 'Πρώτα τα αγγλικά, και για την Κύπρο τα ελληνικά. Οι ρωσικές, οι γερμανικές και οι υπόλοιπες εκδόσεις στοιχειοθετούνται με το ίδιο επίπεδο, μαζί και οι γραφές από δεξιά προς αριστερά.',
    'md.eyebrow': 'Κεφάλαιο VI · Μέθοδος', 'md.title': 'Από τα αρχεία σας <em>σε ένα ολοκληρωμένο βιβλίο.</em>',
    'md.1t': 'Ένα σύντομο τηλεφώνημα', 'md.1d': 'Γνωρίζουμε το έργο και ποιος το αγοράζει. Λαμβάνετε σταθερή προσφορά.',
    'md.2t': 'Λίστα πληροφοριών', 'md.2d': 'Μια γραπτή λίστα με ό,τι λείπει. Δεν επινοούμε ποτέ ένα στοιχείο για να γεμίσει μια σελίδα.',
    'md.3t': 'Το πλήρες προσχέδιο', 'md.3d': 'Ολόκληρο το βιβλίο για έλεγχο — όχι ένα δείγμα σελίδας. Πακέτο Αγγελίας σε 3 εργάσιμες, Βιβλίο Έργου σε 5 έως 15, ανάλογα με την έκταση.',
    'md.4t': 'Δύο γύροι', 'md.4d': 'Δύο γύροι διορθώσεων περιλαμβάνονται σε κάθε προσφορά.',
    'md.5t': 'Παράδοση', 'md.5d': 'Αρχεία έτοιμα για κινητό και για εκτύπωση. Το μισό στην έναρξη, το μισό στην παράδοση.',
    'sd.role': 'Ιδρυτής · σύμβουλος ακινήτων',
    'sd.eyebrow': 'Κεφάλαιο VII · Στούντιο', 'sd.title': 'Γεννήθηκε <em>στο γραφείο πωλήσεων.</em>',
    'sd.p1': 'Το Project Books γεννήθηκε μέσα από χρόνια πωλήσεων ακινήτων. Τα βιβλία μας ξεκινούν από τις ερωτήσεις που κάνουν πραγματικά οι αγοραστές στις επισκέψεις — γι’ αυτό οι σελίδες τις απαντούν πριν καν ειπωθούν.',
    'sd.q': '«Δουλεύω καθημερινά με αγοραστές, επενδυτές και ιδιοκτήτες. Ξέρω τι κοιτάζει ένας αγοραστής και με βάση τι αποφασίζει. Αυτό μπαίνει σε κάθε σελίδα.»',
    'sd.p.1t': 'Δεν επινοούμε πληροφορίες.', 'sd.p.1d': 'Ό,τι δεν υπάρχει στα αρχεία σας δεν τυπώνεται.',
    'sd.p.2t': 'Οι συγκρίσεις μένουν τίμιες.', 'sd.p.2d': 'Ίδια κλίμακα, ίδιο σημείο μέτρησης, κάθε φορά.',
    'sd.p.3t': 'Η μάρκα σας προηγείται.', 'sd.p.3d': 'Το βιβλίο ανήκει στο έργο, όχι σε εμάς.',
    'ct.eyebrow': 'Κεφάλαιο VIII · Ξεκινήστε ένα έργο', 'ct.title': 'Πείτε μας για <em>το έργο σας.</em>',
    'ct.lead': 'Τέσσερις γρήγορες επιλογές. Εμείς συντάσσουμε το μήνυμα — εσείς το στέλνετε στο WhatsApp, κι εμείς απαντάμε με ερωτήσεις και σταθερή προσφορά.',
    'ct.phone': 'Τηλέφωνο · WhatsApp',
    'ct.q1': 'Είστε', 'ct.who1': 'Κατασκευαστής', 'ct.who2': 'Μεσιτικό γραφείο', 'ct.who3': 'Σύμβουλος', 'ct.who4': 'Ιδιοκτήτης',
    'ct.q2': 'Πού', 'ct.p1': 'Λάρνακα', 'ct.p2': 'Πάφος', 'ct.p3': 'Λεμεσός', 'ct.p4': 'Αγία Νάπα · Πρωταράς', 'ct.p5': 'Λευκωσία', 'ct.else': 'Αλλού',
    'ct.q3': 'Τι χρειάζεστε', 'ct.n3': 'Διαδραστική παρουσίαση', 'ct.n5': 'Social media', 'ct.n6': 'Φυλλάδιο',
    'ct.q4': 'Γλώσσες', 'ct.other': 'Άλλη', 'ct.note': 'Κάτι άλλο; (προαιρετικό)', 'ct.noteph': 'Αριθμός κατοικιών, ημερομηνία έναρξης, ένας σύνδεσμος…',
    'ct.wa': 'Αποστολή στο WhatsApp',
    'ft.tag': 'Βιβλία ακινήτων &amp; υλικό πωλήσεων',
    'ft.colophon': 'Κολοφώνας — στοιχειοθετημένο σε EB Garamond και Inter Tight. Φτιαγμένο για αγοραστές από παντού.',
    'ft.top': 'Πίσω στο εξώφυλλο ↑'
  };
  const UI = {
    en: { page: 'p.', ch: 'Chapter', prev: 'Previous page', next: 'Next page', close: 'Close',
      unit: 'Home', beds: 'Bedrooms', internal: 'Internal', veranda: 'Veranda', aspect: 'Aspect', floor: 'Floor', price: 'Price', onreq: 'On request',
      st: { free: 'Available', res: 'Reserved', sold: 'Sold' }, ground: 'Ground · lobby', sea: 'Sea · south',
      asp: { S: 'South · sea view', SE: 'South-east · corner', E: 'East · garden' },
      brief: (d) => `Hello Project Books,\n\nWe are: ${d.who}\nArea: ${d.where}\nWe need: ${d.need || '—'}\nLanguages: ${d.langs || '—'}${d.note ? `\n\n${d.note}` : ''}\n\nCould we arrange a short call?` },
    el: { page: 'σ.', ch: 'Κεφάλαιο', prev: 'Προηγούμενη σελίδα', next: 'Επόμενη σελίδα', close: 'Κλείσιμο',
      unit: 'Σπίτι', beds: 'Υπνοδωμάτια', internal: 'Εσωτερικό', veranda: 'Βεράντα', aspect: 'Προσανατολισμός', floor: 'Όροφος', price: 'Τιμή', onreq: 'Κατόπιν αιτήματος',
      st: { free: 'Διαθέσιμο', res: 'Κρατημένο', sold: 'Πωλημένο' }, ground: 'Ισόγειο · είσοδος', sea: 'Θάλασσα · νότια',
      asp: { S: 'Νότια · θέα θάλασσα', SE: 'Νοτιοανατολικά · γωνιακό', E: 'Ανατολικά · κήπος' },
      brief: (d) => `Γεια σας, Project Books.\n\nΕίμαστε: ${d.who}\nΠεριοχή: ${d.where}\nΧρειαζόμαστε: ${d.need || '—'}\nΓλώσσες: ${d.langs || '—'}${d.note ? `\n\n${d.note}` : ''}\n\nΜπορούμε να κανονίσουμε ένα σύντομο τηλεφώνημα;` }
  };

  let lang = 'en';
  try { lang = localStorage.getItem('pb-lang') || 'en'; } catch (e) {}
  const EN = {};
  $$('[data-t]').forEach(n => { if (!(n.dataset.t in EN)) EN[n.dataset.t] = n.innerHTML; });
  const PH_EN = {};
  $$('[data-tp]').forEach(n => { PH_EN[n.dataset.tp] = n.placeholder; });

  const listeners = [];
  function setLang(l) {
    lang = l === 'el' ? 'el' : 'en';
    document.documentElement.lang = lang;
    $$('[data-t]').forEach(n => { const k = n.dataset.t; n.innerHTML = lang === 'el' && EL[k] ? EL[k] : EN[k]; });
    $$('[data-tp]').forEach(n => { const k = n.dataset.tp; n.placeholder = lang === 'el' && EL[k] ? EL[k] : PH_EN[k]; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('pb-lang', lang); } catch (e) {}
    $$('[data-eur]').forEach(n => { const v = +n.dataset.eur; n.textContent = lang === 'el' ? v.toLocaleString('de-DE') + ' €' : '€' + v.toLocaleString('en-GB'); });
    listeners.forEach(f => f());
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ───────── masthead + menu ───────── */
  const mast = $('#mast'), burger = $('.burger'), menu = $('#menu');
  const darkZones = () => $$('.opening, .chapter.dark, .colophon');
  function mastState() {
    const y = mast.offsetHeight;
    const overDark = darkZones().some(z => { const r = z.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
    const atTop = scrollY < 10;
    mast.classList.toggle('is-paper', !overDark);
    mast.classList.toggle('is-ink', overDark && !atTop);
  }
  addEventListener('scroll', mastState, { passive: true });
  addEventListener('resize', mastState);
  mastState();
  const closeMenu = () => { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); document.body.style.overflow = ''; };
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) mast.classList.add('is-ink'), mast.classList.remove('is-paper'); else mastState();
  });
  $$('#menu a[href^="#"]').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu(); });

  /* ───────── hero: turning book ───────── */
  const hero = { i: 0, timer: null, busy: false, leaves: [] };
  const stack = $('.leafstack');
  const heroPages = BOOKS.region.pages;
  stack.innerHTML = '';
  heroPages.forEach((p, i) => {
    const im = new Image();
    im.className = 'leaf' + (i === 0 ? ' is-current' : '');
    im.src = p.src; im.width = 2240; im.height = 1260; im.alt = '';
    im.decoding = 'async';
    if (i > 1) im.loading = 'lazy';
    stack.appendChild(im);
    hero.leaves.push(im);
  });
  function heroCaption() {
    $('#heroPage').textContent = `${UI[lang].page} ${heroPages[hero.i].src.match(/(\d+)\.webp/)[1]}`;
    $('#heroCap').textContent = heroPages[hero.i][lang];
    $('#heroPrev').setAttribute('aria-label', UI[lang].prev);
    $('#heroNext').setAttribute('aria-label', UI[lang].next);
  }
  function heroGo(dir) {
    if (hero.busy) return;
    const n = heroPages.length, from = hero.i, to = (from + dir + n) % n;
    const A = hero.leaves[from], B = hero.leaves[to];
    hero.i = to; heroCaption();
    if (reduce) { A.className = 'leaf'; B.className = 'leaf is-current'; return; }
    hero.busy = true;
    if (dir > 0) {
      B.className = 'leaf is-next';
      A.className = 'leaf is-turning';
      A.addEventListener('animationend', () => { A.className = 'leaf'; B.className = 'leaf is-current'; hero.busy = false; }, { once: true });
    } else {
      A.className = 'leaf is-next';
      B.className = 'leaf is-back';
      B.addEventListener('animationend', () => { A.className = 'leaf'; B.className = 'leaf is-current'; hero.busy = false; }, { once: true });
    }
  }
  const heroPlay = () => { if (reduce) return; clearInterval(hero.timer); hero.timer = setInterval(() => heroGo(1), 4200); };
  const heroStop = () => clearInterval(hero.timer);
  $('#heroNext').addEventListener('click', () => { heroGo(1); heroPlay(); });
  $('#heroPrev').addEventListener('click', () => { heroGo(-1); heroPlay(); });
  const folio = $('#heroBook');
  folio.addEventListener('mouseenter', heroStop);
  folio.addEventListener('mouseleave', heroPlay);
  new IntersectionObserver(([e]) => e.isIntersecting ? heroPlay() : heroStop()).observe(folio);
  heroCaption();
  listeners.push(heroCaption);

  /* ───────── reader ───────── */
  const R = { dlg: $('#reader'), img: $('#readerImg'), book: null, i: 0 };
  function readerRender(dir = 0) {
    const b = R.book, p = b.pages[R.i];
    R.img.style.setProperty('--dir', `${dir * 24}px`);
    R.img.classList.add('is-loading');
    const pre = new Image();
    pre.onload = pre.onerror = () => { R.img.src = p.src; R.img.alt = p[lang]; requestAnimationFrame(() => R.img.classList.remove('is-loading')); };
    pre.src = p.src;
    $('#readerCap').textContent = p[lang];
    $('#readerCur').textContent = String(R.i + 1).padStart(2, '0');
    $('#readerTot').textContent = String(b.pages.length).padStart(2, '0');
    $('#readerPrev').disabled = R.i === 0;
    $('#readerNext').disabled = R.i === b.pages.length - 1;
    $$('#readerThumbs button').forEach((t, k) => {
      t.setAttribute('aria-selected', String(k === R.i));
      if (k === R.i) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    });
  }
  function readerOpen(key, start = 0) {
    R.book = BOOKS[key]; R.i = start;
    $('#readerNo').textContent = R.book.no;
    $('#readerTitle').textContent = R.book.title[lang];
    $('#readerPdf').href = typeof R.book.pdf === 'object' ? R.book.pdf[lang] : R.book.pdf;
    const th = $('#readerThumbs'); th.innerHTML = '';
    R.book.pages.forEach((p, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', p[lang]);
      b.innerHTML = `<img src="${p.th}" alt="" loading="lazy" width="480" height="270">`;
      b.addEventListener('click', () => { const d = Math.sign(k - R.i); R.i = k; readerRender(d); });
      th.appendChild(b);
    });
    $('#readerPrev').setAttribute('aria-label', UI[lang].prev);
    $('#readerNext').setAttribute('aria-label', UI[lang].next);
    $('#readerClose').setAttribute('aria-label', UI[lang].close);
    heroStop();
    R.dlg.showModal();
    readerRender(0);
  }
  const readerStep = d => { const n = R.i + d; if (!R.book || n < 0 || n >= R.book.pages.length) return; R.i = n; readerRender(d); };
  $$('[data-open]').forEach(b => b.addEventListener('click', () => readerOpen(b.dataset.open, b.classList.contains('leafstack') ? hero.i : +(b.dataset.start || 0))));
  $('#readerPrev').addEventListener('click', () => readerStep(-1));
  $('#readerNext').addEventListener('click', () => readerStep(1));
  $('#readerClose').addEventListener('click', () => R.dlg.close());
  R.dlg.addEventListener('close', heroPlay);
  R.dlg.addEventListener('click', e => { if (e.target === R.dlg) R.dlg.close(); });
  R.dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') readerStep(1); if (e.key === 'ArrowLeft') readerStep(-1); });
  let sx = null, sy = null;
  const stage = $('#readerStage');
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) readerStep(dx < 0 ? 1 : -1);
    sx = null;
  });

  /* ───────── II · anatomy ───────── */
  const pins = $$('.pin'), notes = $$('.anatomy-notes li');
  function pinOn(k) {
    pins.forEach((p, i) => p.classList.toggle('is-on', i === k));
    notes.forEach((n, i) => n.classList.toggle('is-on', i === k));
  }
  pins.forEach((p, i) => { p.addEventListener('click', () => pinOn(i)); p.addEventListener('mouseenter', () => pinOn(i)); });
  notes.forEach((n, i) => { n.addEventListener('click', () => pinOn(i)); n.addEventListener('mouseenter', () => pinOn(i)); });
  pinOn(0);

  /* ───────── III-A · balcony study ───────── */
  const BAL = {
    en: { q: 'Where can four dine outside?', a: 'The smaller veranda works better. Its extra half-metre of depth leaves a full metre behind the chairs.',
      room: 'Living room', behind: 'behind the chairs', tucked: 'chairs tucked in', better: 'WORKS BETTER', door: 'sliding door' },
    el: { q: 'Πού μπορούν να φάνε τέσσερα άτομα έξω;', a: 'Η μικρότερη βεράντα λειτουργεί καλύτερα. Το επιπλέον μισό μέτρο βάθους αφήνει ένα ολόκληρο μέτρο πίσω από τις καρέκλες.',
      room: 'Σαλόνι', behind: 'πίσω από τις καρέκλες', tucked: 'καρέκλες μέσα', better: 'ΠΙΟ ΑΝΕΤΗ', door: 'συρόμενη πόρτα' }
  };
  let balLang = 'en';
  const svgB = $('#balcony'), chairsBox = $('#balChairs');
  function drawBalcony() {
    const narrow = svgB.parentElement.clientWidth < 620;
    const t = BAL[balLang], out = chairsBox.checked, M = narrow ? 50 : 62; // px per metre
    svgB.innerHTML = '';
    svgB.classList.toggle('chairs-in', !out);
    svgB.classList.toggle('narrow', narrow);
    svgB.setAttribute('viewBox', narrow ? '0 0 500 760' : '0 0 1000 450');
    const wallY = 200;
    const plans = narrow ? [
      { x: 24, oy: 0, w: 8, d: 2.5, label: 'A', area: '20 m²', gap: 50, best: false },
      { x: 24, oy: 400, w: 6, d: 3, label: 'B', area: '18 m²', gap: 100, best: true }
    ] : [
      { x: 40, oy: 0, w: 8, d: 2.5, label: 'A', area: '20 m²', gap: 50, best: false },
      { x: 40 + 8 * M + 80, oy: 0, w: 6, d: 3, label: 'B', area: '18 m²', gap: 100, best: true }
    ];
    plans.forEach(p => {
      const W = p.w * M, D = p.d * M, g = el('g', { transform: `translate(0 ${p.oy})` }, svgB);
      // title
      const tt = el('text', { x: p.x, y: 46, class: 't-title' }, g); tt.textContent = `${p.label} · ${p.area}`;
      const td = el('text', { x: p.x, y: 72, class: 't-dim' }, g); td.textContent = `${p.w.toFixed(2)} × ${p.d.toFixed(2)} m`;
      if (p.best) {
        const bw = 132; el('rect', { x: p.x + W - bw, y: 28, width: bw, height: 28, class: 'verdict' }, g);
        const vt = el('text', { x: p.x + W - bw / 2, y: 47, class: 'verdict-t', 'text-anchor': 'middle' }, g); vt.textContent = t.better;
      }
      // room strip
      el('rect', { x: p.x, y: wallY - 92, width: W, height: 92, class: 'room' }, g);
      const rt = el('text', { x: p.x + 16, y: wallY - 60, class: 't-dim' }, g); rt.textContent = t.room;
      // slab
      el('rect', { x: p.x, y: wallY, width: W, height: D, class: 'slab' }, g);
      // wall with sliding door opening
      const dx0 = p.x + W * 0.18, dx1 = dx0 + 2.4 * M;
      el('path', { d: `M${p.x} ${wallY}H${dx0}M${dx1} ${wallY}H${p.x + W}`, class: 'wall' }, g);
      el('path', { d: `M${dx0} ${wallY - 3}H${dx0 + 1.3 * M}M${dx1 - 1.3 * M} ${wallY + 3}H${dx1}`, class: 'door' }, g);
      // rail
      el('path', { d: `M${p.x} ${wallY + D}H${p.x + W}`, class: 'rail' }, g);
      // furniture: chair band 0.6, table 0.8, chair band 0.6 (from wall)
      const cx = p.x + W * 0.58, tw = 1.4 * M, th = 0.8 * M, cb = 0.6 * M, cs = 0.45 * M;
      const ty = wallY + cb;
      const tuck = out ? 0 : 0.22 * M;
      [-1, 1].forEach(s => {
        const ccx = cx + s * 0.36 * M;
        el('rect', { x: ccx - cs / 2, y: ty - cb + (cb - cs) / 2 + tuck, width: cs, height: cs, rx: 6, class: 'chair' }, g);
        el('rect', { x: ccx - cs / 2, y: ty + th + (cb - cs) / 2 - tuck, width: cs, height: cs, rx: 6, class: 'chair chair-out' }, g);
      });
      el('rect', { x: cx - tw / 2, y: ty, width: tw, height: th, rx: 3, class: 'table' }, g);
      // clearance band
      const gy = wallY + 2 * cb + th, gh = D - (2 * cb + th);
      el('rect', { x: p.x + 3, y: gy, width: W - 6, height: gh - 2, class: 'gap', opacity: out ? .65 : .18 }, g);
      // dims
      const ddx = p.x + W + 18;
      el('path', { d: `M${ddx} ${wallY}V${wallY + D}M${ddx - 6} ${wallY}h12M${ddx - 6} ${wallY + D}h12`, class: 'dim' }, g);
      const dl = el('text', { x: ddx + 10, y: wallY + D / 2 + 5, class: 't-dim' }, g); dl.textContent = `${p.d.toFixed(2)}`;
      el('path', { d: `M${p.x} ${wallY + D + 26}H${p.x + W}M${p.x} ${wallY + D + 20}v12M${p.x + W} ${wallY + D + 20}v12`, class: 'dim' }, g);
      const wl = el('text', { x: p.x + W / 2, y: wallY + D + 50, class: 't-dim', 'text-anchor': 'middle' }, g); wl.textContent = `${p.w.toFixed(2)} m`;
      // gap callout
      const gx = p.x + 30;
      el('path', { d: `M${gx} ${gy + 3}V${gy + gh - 4}`, class: 'gapdim' }, g);
      const gt = el('text', { x: gx + 12, y: gy + gh / 2 + 6, class: 't-gap' }, g);
      gt.textContent = out ? `${p.gap} cm ${t.behind}` : t.tucked;
      // door label
      const dt = el('text', { x: (dx0 + dx1) / 2, y: wallY - 12, class: 't-dim', 'text-anchor': 'middle' }, g); dt.textContent = t.door;
    });
    $('#balQ').textContent = t.q; $('#balQ').lang = balLang;
    $('#balA').textContent = t.a; $('#balA').lang = balLang;
  }
  $$('[data-bl]').forEach(b => b.addEventListener('click', () => {
    balLang = b.dataset.bl;
    $$('[data-bl]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    drawBalcony();
  }));
  chairsBox.addEventListener('change', drawBalcony);
  drawBalcony();
  listeners.push(() => { const b = $(`[data-bl="${lang}"]`); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); });
  let balNarrow = svgB.classList.contains('narrow'), rzT;
  addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => { const n = svgB.parentElement.clientWidth < 620; if (n !== balNarrow) { balNarrow = n; drawBalcony(); } }, 150); });

  /* ───────── III-B · availability model ───────── */
  const svgS = $('#stock'), card = $('#unitCard');
  const FLOORS = 6, W = 3, D = 2, H = 0.52, PODIUM = 0.42, S = 104, CX = 470, CY = 430;
  const P = (x, y, z) => [CX + (x - y) * 0.866 * S, CY + (x + y) * 0.5 * S - z * S];
  const pts = arr => arr.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
  // four homes per floor: A, B on the sea face; C wraps the south-east corner; D on the garden face
  const TYPES = { A: { beds: 2, int: 84, ver: 16, asp: 'S' }, B: { beds: 1, int: 58, ver: 12, asp: 'S' }, C: { beds: 3, int: 118, ver: 24, asp: 'SE' },
    D: { beds: 2, int: 86, ver: 14, asp: 'E' } };
  const statusOf = (f, k) => { const h = (f * 7 + k.charCodeAt(0) * 13) % 10; return h < 5 ? 'free' : h < 7 ? 'res' : 'sold'; };
  const units = [];
  const filter = { beds: 'all', free: false };
  let selected = null;
  function drawStock() {
    svgS.innerHTML = '';
    // ground + shadow
    const g0 = -0.6, g1x = W + 0.9, g1y = D + 0.9;
    el('polygon', { points: pts([P(g0, g0, 0), P(g1x, g0, 0), P(g1x, g1y, 0), P(g0, g1y, 0)]), class: 'ground' }, svgS);
    el('polygon', { points: pts([P(W, 0, 0), P(W + 1.1, 0.3, 0), P(W + 1.1, D + 0.3, 0), P(W, D, 0)]), class: 'shadow' }, svgS);
    // sea line on the south (y = D side)
    const sl = el('path', { d: `M${P(-0.5, D + 1.4, 0).join(' ')}L${P(W + 0.6, D + 1.4, 0).join(' ')}`, class: 'sealine' }, svgS);
    const st = el('text', { x: P(-0.2, D + 2.1, 0)[0], y: P(-0.2, D + 2.1, 0)[1], class: 'sea' }, svgS); st.textContent = UI[lang].sea;
    // podium
    el('polygon', { points: pts([P(0, D, 0), P(W, D, 0), P(W, D, PODIUM), P(0, D, PODIUM)]), class: 'slabface', fill: '#22364d' }, svgS);
    el('polygon', { points: pts([P(W, D, 0), P(W, 0, 0), P(W, 0, PODIUM), P(W, D, PODIUM)]), class: 'slabface', fill: '#1a2b40' }, svgS);
    const gl = el('text', { x: P(0, D, PODIUM / 2)[0] - 16, y: P(0, D, PODIUM / 2)[1] + 4, class: 'flabel', 'text-anchor': 'end' }, svgS); gl.textContent = UI[lang].ground;
    units.length = 0;
    for (let f = 0; f < FLOORS; f++) {
      const z0 = PODIUM + f * H, z1 = z0 + H - 0.04;
      // sea face (y = D): one bay per x unit; garden face (x = W): one bay per y unit
      const L = (x0, x1) => ({ face: 'l', poly: [P(x0, D, z0), P(x1, D, z0), P(x1, D, z1), P(x0, D, z1)],
        win: [P(x0 + 0.18, D, z0 + 0.1), P(x1 - 0.18, D, z0 + 0.1), P(x1 - 0.18, D, z1 - 0.12), P(x0 + 0.18, D, z1 - 0.12)] });
      const Rf = (y1, y0) => ({ face: 'r', poly: [P(W, y1, z0), P(W, y0, z0), P(W, y0, z1), P(W, y1, z1)],
        win: [P(W, y1 - 0.2, z0 + 0.1), P(W, y0 + 0.2, z0 + 0.1), P(W, y0 + 0.2, z1 - 0.12), P(W, y1 - 0.2, z1 - 0.12)] });
      units.push({ f: f + 1, k: 'A', parts: [L(0.02, 0.98)] });
      units.push({ f: f + 1, k: 'B', parts: [L(1.02, 1.98)] });
      units.push({ f: f + 1, k: 'C', parts: [L(2.02, 2.98), Rf(D - 0.02, D - 0.98)] });
      units.push({ f: f + 1, k: 'D', parts: [Rf(D - 1.02, D - 1.98)] });
      const fl = el('text', { x: P(0, D, z0 + H / 2)[0] - 16, y: P(0, D, z0 + H / 2)[1] + 4, class: 'flabel', 'text-anchor': 'end', 'data-floor': f + 1 }, svgS);
      fl.textContent = `${f + 1}`;
    }
    units.forEach(u => {
      u.id = `${u.f}${u.k}`; u.t = TYPES[u.k]; u.st = statusOf(u.f, u.k);
      const match = (filter.beds === 'all' || String(u.t.beds) === filter.beds) && (!filter.free || u.st === 'free');
      const pick = () => { if (!match) return; selected = u.id; drawStock(); showUnit(u); };
      const polys = u.parts.map((p, pi) => {
        const a = { points: pts(p.poly), class: `u ${p.face} ${u.st}${match ? '' : ' dim'}${selected === u.id ? ' sel' : ''}`, 'data-unit': u.id };
        if (pi === 0) Object.assign(a, { tabindex: match ? 0 : -1, role: 'button', 'aria-label': `${UI[lang].unit} ${u.id}, ${u.t.beds} ${UI[lang].beds}, ${UI[lang].st[u.st]}` });
        else a['aria-hidden'] = 'true';
        const poly = el('polygon', a, svgS);
        el('polygon', { points: pts(p.win), class: 'win' }, svgS);
        return poly;
      });
      polys.forEach(poly => {
        poly.addEventListener('click', pick);
        poly.addEventListener('mouseenter', () => { polys.forEach(q => q.classList.add('hov')); const l = svgS.querySelector(`[data-floor="${u.f}"]`); l && l.classList.add('on'); });
        poly.addEventListener('mouseleave', () => { polys.forEach(q => q.classList.remove('hov')); const l = svgS.querySelector(`[data-floor="${u.f}"]`); l && l.classList.remove('on'); });
      });
      polys[0].addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); const n = svgS.querySelector('.u.sel[tabindex]'); n && n.focus(); } });
    });
    // roof
    const zr = PODIUM + FLOORS * H;
    el('polygon', { points: pts([P(0, 0, zr), P(W, 0, zr), P(W, D, zr), P(0, D, zr)]), class: 'roof' }, svgS);
    el('polygon', { points: pts([P(0.4, 0.3, zr), P(1.4, 0.3, zr), P(1.4, 1.0, zr), P(0.4, 1.0, zr)]), fill: '#344a64' }, svgS);
    if (selected) { const l = svgS.querySelector(`[data-floor="${selected.match(/\d+/)[0]}"]`); l && l.classList.add('on'); }
  }
  function showUnit(u) {
    const L = UI[lang];
    card.innerHTML = `<div class="uc-head"><b>${L.unit} ${u.id}</b><span class="uc-status ${u.st}">${L.st[u.st]}</span></div>
      <dl class="uc-grid">
        <div><dt>${L.beds}</dt><dd>${u.t.beds}</dd></div>
        <div><dt>${L.floor}</dt><dd>${u.f}</dd></div>
        <div><dt>${L.internal}</dt><dd>${u.t.int} m²</dd></div>
        <div><dt>${L.veranda}</dt><dd>${u.t.ver} m²</dd></div>
        <div><dt>${L.aspect}</dt><dd>${L.asp[u.t.asp]}</dd></div>
        <div><dt>${L.price}</dt><dd>${L.onreq}</dd></div>
      </dl>`;
  }
  function resetCard() {
    const u = selected && units.find(x => x.id === selected);
    if (u) showUnit(u); else card.innerHTML = `<p class="uc-empty">${lang === 'el' ? EL['st.b.empty'] : EN['st.b.empty']}</p>`;
  }
  $$('.chips button').forEach(b => b.addEventListener('click', () => {
    filter.beds = b.dataset.f;
    $$('.chips button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const u = selected && units.find(x => x.id === selected);
    if (u && filter.beds !== 'all' && String(u.t.beds) !== filter.beds) selected = null;
    drawStock(); resetCard();
  }));
  $('#onlyFree').addEventListener('change', e => {
    filter.free = e.target.checked;
    const u = selected && units.find(x => x.id === selected);
    if (u && filter.free && u.st !== 'free') selected = null;
    drawStock(); resetCard();
  });
  drawStock();
  listeners.push(() => { drawStock(); resetCard(); });

  /* ───────── V · languages ───────── */
  const words = $$('#words li');
  let wi = 0;
  if (!reduce) setInterval(() => { words.forEach((w, i) => w.classList.toggle('is-on', i === wi)); wi = (wi + 1) % words.length; }, 1600);

  /* ───────── VIII · brief composer ───────── */
  const form = $('#brief');
  function compose() {
    const fd = new FormData(form);
    // EN: the form values; EL: the visible (translated) labels, with language names in Greek
    const LANG_EL = { English: 'Αγγλικά', Greek: 'Ελληνικά', Russian: 'Ρωσικά', German: 'Γερμανικά', Other: 'Άλλη' };
    const pickd = name => $$(`input[name="${name}"]:checked`, form).map(i =>
      lang === 'el' ? (name === 'langs' ? LANG_EL[i.value] : i.nextElementSibling.textContent.trim()) : i.value);
    const d = {
      who: pickd('who')[0] || '',
      where: pickd('where')[0] || '',
      need: pickd('need').join(', '),
      langs: pickd('langs').join(', '),
      note: (fd.get('note') || '').trim()
    };
    const msg = UI[lang].brief(d);
    $('#briefPreview').textContent = msg;
    $('#sendWa').href = `https://wa.me/905358531444?text=${encodeURIComponent(msg)}`;
  }
  form.addEventListener('input', compose);
  form.addEventListener('change', compose);
  form.addEventListener('submit', e => e.preventDefault());
  compose();
  listeners.push(compose);

  /* ───────── reveal + running folio + active nav ───────── */
  $$('.ch-head, .shelf > *, .anatomy, .study, .offer, .extras, .words, .steps li, .studio-grid > *, .contact-grid > *, .toc li').forEach(n => n.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(n => io.observe(n));

  const runner = $('#runner'), chapters = $$('.chapter[data-folio]');
  const navLinks = $$('#menu a[href^="#"]');
  function runnerUpdate() {
    const mid = innerHeight * 0.45;
    let cur = null;
    chapters.forEach(c => { const r = c.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = c; });
    runner.classList.toggle('is-on', !!cur && !R.dlg.open);
    if (cur) {
      const eb = $('.eyebrow', cur);
      $('#runnerCh').textContent = eb ? eb.textContent : 'Project Books';
      $('#runnerP').textContent = `${UI[lang].page} ${cur.dataset.folio}`;
      navLinks.forEach(a => a.classList.toggle('is-here', a.getAttribute('href') === `#${cur.id}`));
    } else navLinks.forEach(a => a.classList.remove('is-here'));
  }
  addEventListener('scroll', runnerUpdate, { passive: true });
  listeners.push(runnerUpdate);

  setLang(lang);
  runnerUpdate();
})();
