/* =====================================================================
   certibiocide.eu — calendrier des sessions (source unique)
   ---------------------------------------------------------------------
   Pour ajouter, déplacer ou supprimer une session : modifier la liste
   « dates » ci-dessous (format AAAA-MM-JJ, début puis fin), puis
   enregistrer. Toutes les pages se mettent à jour automatiquement :
   - accueil : section « Prochaines sessions » (onglets par formation) ;
   - pages Certibiocide Désinfectants et Nuisibles (« Prochaines sessions ») ;
   - « Prochaine session » sur les cartes formation ;
   - liste « Session souhaitée » du formulaire d'inscription.
   Session d'une journée : même date en début et en fin.
   Les sessions terminées disparaissent d'elles-mêmes.
   ===================================================================== */
window.CB_SESSIONS = {
  desinfectants: {
    titre: 'Formation Distanciel Certibiocide Désinfectant – 1 journée',
    horaires: '09:00 – 17:00',
    modalite: 'En visio, Distanciel, depuis chez soi',
    formation: 'Certibiocide Désinfectants (7 h)',   // valeur envoyée par le formulaire
    page: 'certibiocide-desinfectants.html',
    duree: '1 journée',
    dates: [
      ['2026-12-11', '2026-12-11'], ['2026-12-18', '2026-12-18'],
      ['2027-01-07', '2027-01-07'], ['2027-01-22', '2027-01-22'],
      ['2027-02-04', '2027-02-04'], ['2027-02-19', '2027-02-19'],
      ['2027-03-11', '2027-03-11'], ['2027-03-26', '2027-03-26'],
      ['2027-04-08', '2027-04-08'], ['2027-04-23', '2027-04-23'],
      ['2027-05-13', '2027-05-13'], ['2027-05-28', '2027-05-28'],
      ['2027-06-25', '2027-06-25'],
    ],
  },
  nuisibles: {
    titre: 'Formation Distanciel Certibiocides Nuisibles – 3 jours',
    horaires: '09:00 – 17:00',
    modalite: 'En visio, Distanciel, depuis chez soi',
    formation: 'Certibiocide Nuisibles (21 h)',   // valeur envoyée par le formulaire
    page: 'certibiocide-nuisibles.html',
    duree: '3 jours',
    dates: [
      // Décembre 2026
      ['2026-12-07', '2026-12-09'], ['2026-12-14', '2026-12-16'], ['2026-12-21', '2026-12-23'], ['2026-12-28', '2026-12-30'],
      // Janvier 2027
      ['2027-01-04', '2027-01-06'], ['2027-01-12', '2027-01-14'], ['2027-01-18', '2027-01-20'], ['2027-01-25', '2027-01-27'],
      // Février 2027
      ['2027-02-01', '2027-02-03'], ['2027-02-08', '2027-02-10'], ['2027-02-15', '2027-02-17'], ['2027-02-22', '2027-02-24'],
      // Mars 2027
      ['2027-03-01', '2027-03-03'], ['2027-03-08', '2027-03-10'], ['2027-03-15', '2027-03-17'], ['2027-03-22', '2027-03-24'],
      // Avril 2027
      ['2027-04-05', '2027-04-07'], ['2027-04-12', '2027-04-14'], ['2027-04-19', '2027-04-21'], ['2027-04-26', '2027-04-28'],
      // Mai 2027
      ['2027-05-03', '2027-05-05'], ['2027-05-10', '2027-05-12'], ['2027-05-18', '2027-05-20'], ['2027-05-24', '2027-05-26'],
      // Juin 2027
      ['2027-06-07', '2027-06-09'], ['2027-06-14', '2027-06-16'], ['2027-06-21', '2027-06-23'], ['2027-06-28', '2027-06-30'],
    ],
  },
};
