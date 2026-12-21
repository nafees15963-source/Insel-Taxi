import type { RideType } from '@/lib/booking';

export type ServicePageContent = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  rideType: RideType;
  formTitle: string;
  formHint: string;
  sections: { title: string; text: string; items?: string[] }[];
  questions: { question: string; answer: string }[];
};

export const servicePages = {
  taxifahrten: {
    title: 'Taxi & Alltagsfahrten in Ratzeburg',
    description:
      'Taxi für Alltag, Termine und längere Strecken in Ratzeburg anfragen. Informationen zum Fuhrpark und eigenes Formular für WhatsApp oder E-Mail.',
    heading: 'Zum Einkauf, zum Bahnhof, zu Freunden',
    intro:
      'Fragen Sie Ihre Fahrt in Ratzeburg und Umgebung direkt bei uns an. Auch längere Strecken fahren wir nach persönlicher Abstimmung.',
    rideType: 'Taxifahrt',
    formTitle: 'Taxifahrt anfragen',
    formHint: 'Zum Beispiel Kindersitz, viel Gepäck oder Rückfahrt',
    sections: [
      {
        title: 'Für die täglichen Wege und größere Vorhaben',
        text: 'Eine kurze Strecke in der Stadt oder eine Fahrt quer durch Deutschland: Wir stimmen Abholung, Ziel und Verfügbarkeit mit Ihnen ab. Fahrten ins Ausland sind auf Anfrage möglich.',
        items: [
          'Einkäufe, Besuche und private Termine',
          'Fahrten zum oder vom Bahnhof',
          'Längere private Fahrten, regional und bundesweit',
          'Eine Rückfahrt können Sie gleich mit anfragen',
        ],
      },
      {
        title: 'Das passende Fahrzeug für Ihre Fahrt',
        text: 'Unser SUV bietet bis zu 6 Fahrgästen Platz, das Großraumtaxi bis zu 8. Nennen Sie die Personenzahl und teilen Sie uns größeres Gepäck, einen benötigten Kindersitz oder Hilfsmittel vorab mit. Wir klären, welches Fahrzeug für Ihre Fahrt verfügbar und geeignet ist.',
      },
      {
        title: 'Abholort und Fahrpreis persönlich klären',
        text: 'Eine vollständige Adresse mit Hausnummer hilft uns bei der Abholung. Bei Bahnhöfen oder größeren Gebäuden können Sie einen Treffpunkt bei den Wünschen ergänzen. Fragen zum Fahrpreis besprechen wir anhand Ihrer Strecke; die Tarifinformationen finden Sie auf unserer Fahrpreisseite.',
      },
    ],
    questions: [
      {
        question: 'Kann ich auch kurzfristig ein Taxi anfragen?',
        answer:
          'Ja. Wenn Sie möglichst bald losfahren möchten, rufen Sie bitte direkt an. Wir besprechen die aktuelle Verfügbarkeit mit Ihnen.',
      },
      {
        question: 'Wie frage ich eine Hin- und Rückfahrt an?',
        answer:
          'Tragen Sie die erste Fahrt in das Formular ein. Die gewünschte Rückfahrt mit Datum, Uhrzeit und Abholort können Sie bei den Wünschen ergänzen.',
      },
    ],
  },
  geschaeftsfahrten: {
    title: 'Geschäftsfahrten in Ratzeburg, regional & bundesweit',
    description:
      'Geschäftsfahrten für Mitarbeitende, Geschäftsreisende und Gäste persönlich abstimmen. Eigene Leistungsseite mit Anfrageformular für Insel Taxi Ratzeburg.',
    heading: 'Geschäftsfahrten durch ganz Deutschland',
    intro:
      'Ob Kundentermin, Besuch im Unternehmen oder längere Geschäftsreise: Wir fahren Geschäftsreisende, Mitarbeitende und Gäste regional und bundesweit. Die Einzelheiten vereinbaren Sie direkt mit uns.',
    rideType: 'Geschäftsfahrt',
    formTitle: 'Geschäftsfahrt anfragen',
    formHint: 'Zum Beispiel Firma, Treffpunkt oder Rechnung',
    sections: [
      {
        title: 'Unterwegs für Ihr Unternehmen',
        text: 'Fragen Sie eine einzelne Fahrt oder Ihren konkreten Reisebedarf an. Abholort, Zeit und Ziel stimmen wir vorab persönlich ab.',
        items: [
          'Fahrten zu Kunden und Geschäftsterminen',
          'Abholung von Gästen und Mitarbeitenden',
          'Verbindungen zwischen Bahnhof, Hotel und Unternehmen',
          'Längere Geschäftsreisen innerhalb Deutschlands',
        ],
      },
      {
        title: 'Allein oder gemeinsam zum Termin',
        text: 'Für mehrere Mitreisende stehen ein SUV mit bis zu 6 und ein Großraumtaxi mit bis zu 8 Fahrgastplätzen zur Anfrage bereit. Bitte nennen Sie die Personenzahl sowie größeres Gepäck, damit wir die Fahrzeugwahl mit Ihnen abstimmen können.',
      },
      {
        title: 'Rechnung und wiederkehrende Fahrten',
        text: 'Eine Rechnung ist nach Vereinbarung möglich. Teilen Sie uns Ihren Rechnungswunsch und die Firma bei der Anfrage mit. Wenn Sie regelmäßig Fahrten benötigen, besprechen wir Termine, Umfang und Abrechnung persönlich. Ein Firmenkonto oder eine Registrierung auf der Website ist dafür nicht erforderlich.',
      },
    ],
    questions: [
      {
        question: 'Kann ich für einen Gast oder Mitarbeitenden anfragen?',
        answer:
          'Ja. Geben Sie Ihren Namen als anfragende Person an und beschreiben Sie den Treffpunkt bei den Wünschen. Weitere Angaben zur Abholung stimmen wir direkt mit Ihnen ab.',
      },
      {
        question: 'Kann ich mehrere Termine oder eine Rückfahrt anfragen?',
        answer:
          'Ja. Ergänzen Sie die gewünschten weiteren Fahrten bei den Wünschen oder besprechen Sie Ihren Ablauf telefonisch mit uns. Jede Fahrt wird persönlich bestätigt.',
      },
    ],
  },
  kinderfahrten: {
    title: 'Kinderfahrten in Ratzeburg, persönlich abstimmen',
    description:
      'Kinderfahrten zu Schule, Sport und Terminen in Ratzeburg anfragen. Kindersitz, Abholung und Übergabe vorab besprechen. Mit eigenem Anfrageformular.',
    heading: 'Kinderfahrten, vorher genau besprochen',
    intro:
      'Zur Schule, zum Sport oder zu einem Termin: Eltern und Erziehungsberechtigte können Kinderfahrten bei uns anfragen. Abholung, passende Sitzmöglichkeiten und Übergabe besprechen wir vor der Fahrt persönlich.',
    rideType: 'Kinderfahrt',
    formTitle: 'Kinderfahrt anfragen',
    formHint:
      'Zum Beispiel Kindersitz oder Begleitperson. Bitte Ihren eigenen Namen angeben, nicht den des Kindes',
    sections: [
      {
        title: 'Fahrten passend zu Ihrem Familienalltag',
        text: 'Nennen Sie uns die gewünschte Strecke und Zeit. Wir klären mit Ihnen, ob und wie die Fahrt möglich ist.',
        items: [
          'Fahrten zur Schule',
          'Fahrten zum Sport und zu Freizeitaktivitäten',
          'Fahrten zu vereinbarten Terminen',
          'Wiederkehrende Fahrten nach persönlicher Abstimmung',
        ],
      },
      {
        title: 'Kindersitz bitte vorher abstimmen',
        text: 'Wenn ein Kindersitz benötigt wird, teilen Sie uns das bei der Anfrage mit. Die passende Sitzlösung und deren Verfügbarkeit klären wir anhand von Alter und Größe persönlich mit Ihnen. Zählen Sie Kinder und erwachsene Begleitpersonen bei der Personenzahl mit.',
      },
      {
        title: 'Abholung und Übergabe klar vereinbaren',
        text: 'Besprechen Sie mit uns den genauen Treffpunkt, eine mögliche Begleitung und wer das Kind am Ziel empfängt. Geben Sie im Formular Ihre eigenen Kontaktdaten an. Namen des Kindes oder weitere persönliche Einzelheiten müssen Sie nicht in das Freitextfeld schreiben.',
      },
    ],
    questions: [
      {
        question: 'Kann ich eine regelmäßige Fahrt anfragen?',
        answer:
          'Ja. Nennen Sie die gewünschten Wochentage und Zeiten bei den Wünschen oder rufen Sie uns an. Die Verfügbarkeit und den Ablauf stimmen wir mit Ihnen ab.',
      },
      {
        question: 'Kann ein Kind ohne erwachsene Begleitung mitfahren?',
        answer:
          'Bitte klären Sie das vorab telefonisch mit uns. Wir besprechen die konkrete Fahrt, Abholung und Übergabe, bevor eine Zusage erfolgt.',
      },
    ],
  },
  kurierfahrten: {
    title: 'Kurierfahrten in Ratzeburg: Dokumente & Sendungen',
    description:
      'Kurierfahrt für Dokumente, Pakete oder Waren anfragen. Abholung, Ziel und Sendungsdetails persönlich klären. Eigenes Formular mit WhatsApp und E-Mail.',
    heading: 'Kurierfahrten für Dokumente und Pakete',
    intro:
      'Dokumente, Pakete oder Waren: Fragen Sie eine Kurierfahrt in Ratzeburg, in der Region oder über eine längere Strecke bei uns an. Wir besprechen, ob Ihre Sendung transportiert werden kann und wie die Übergabe erfolgt.',
    rideType: 'Kurierfahrt',
    formTitle: 'Kurierfahrt anfragen',
    formHint: 'Bitte Anzahl, ungefähre Maße und Gewicht der Sendung nennen',
    sections: [
      {
        title: 'Ihre Sendung und der gewünschte Weg',
        text: 'Teilen Sie uns mit, was abgeholt werden soll und wohin es geht. Die Annahme der Sendung sowie Strecke und Verfügbarkeit stimmen wir persönlich ab.',
        items: [
          'Dokumente und Unterlagen',
          'Pakete und Waren nach Absprache',
          'Abholung und Lieferung in der Region',
          'Längere Strecken nach individueller Vereinbarung',
        ],
      },
      {
        title: 'Diese Angaben helfen bei der Planung',
        text: 'Nennen Sie die Anzahl der Sendungsstücke, ungefähre Maße und das Gewicht. Besondere Anforderungen an den Transport besprechen Sie bitte vorab mit uns. So können wir klären, ob ein passendes Fahrzeug verfügbar ist. Vertrauliche Inhalte von Dokumenten gehören nicht in das Anfrageformular.',
      },
      {
        title: 'Abholung, Übergabe und Preis',
        text: 'Die Uhrzeit im Formular ist Ihre gewünschte Abholzeit. Einen gewünschten Liefertermin können Sie bei den Wünschen ergänzen. Treffpunkte, erreichbare Ansprechpersonen, Übergabe und Preis vereinbaren wir vor dem Transport persönlich. Eine feste Lieferzeit wird durch das Absenden des Formulars noch nicht zugesagt.',
      },
    ],
    questions: [
      {
        question: 'Was mache ich bei einer dringenden Sendung?',
        answer:
          'Rufen Sie uns direkt an und nennen Sie Abholort, Ziel und die gewünschte Zeit. Wir prüfen mit Ihnen die aktuelle Verfügbarkeit.',
      },
      {
        question: 'Kann jede Sendung mitgenommen werden?',
        answer:
          'Ob ein Transport möglich ist, hängt von Art, Größe, Gewicht und Anforderungen der Sendung ab. Bitte stimmen Sie diese Angaben vorab mit uns ab.',
      },
    ],
  },
  krankenfahrten: {
    title: 'Krankenfahrten regional & bundesweit, einfach anfragen',
    description:
      'Krankenfahrt zum Arzt, zur Klinik oder zur Behandlung anfragen. Einfaches Formular, persönliche Abstimmung und Hilfe per Telefon.',
    heading: 'Zum Arzt, zur Reha, zur Dialyse',
    intro:
      'Wir fahren Sie zu Praxis, Klinik und regelmäßigen Behandlungen, in Ratzeburg und bundesweit. Fragen zu Hilfsmitteln, Unterstützung oder Abrechnung klären wir am besten am Telefon.',
    rideType: 'Krankenfahrt',
    formTitle: 'Krankenfahrt anfragen',
    formHint: 'Zum Beispiel Rückfahrt oder Rollator. Bitte keine Diagnosen eintragen',
    sections: [
      {
        title: 'Welche Fahrten Sie anfragen können',
        text: 'Eine Krankenfahrt ist eine Taxifahrt zu oder von einer medizinischen Einrichtung. Eine medizinische Betreuung während der Fahrt ist damit nicht verbunden.',
        items: [
          'Arzt- und Kliniktermine',
          'Regelmäßige Behandlungen, etwa Dialyse',
          'Fahrten zur Reha',
          'Abholung nach einem Klinikaufenthalt',
          'Hin- und Rückfahrten nach Absprache',
        ],
      },
      {
        title: 'Welche Unterlagen Sie brauchen',
        text: 'Wenn Ihre Krankenkasse die Fahrt bezahlen soll, können eine ärztliche Verordnung und eine vorherige Genehmigung erforderlich sein. Klären Sie vor der Fahrt mit Ihrer Praxis und Ihrer Krankenkasse, welche Unterlagen Sie benötigen.',
      },
      {
        title: 'Wer die Kosten übernimmt',
        text: 'Eine Kostenübernahme hängt von den persönlichen Voraussetzungen und der Fahrt ab. Wir können dazu keine pauschale Zusage machen. Auch mögliche gesetzliche Zuzahlungen sollten Sie vorher klären. Die Abrechnung und die erforderlichen Unterlagen stimmen Sie bitte vorab telefonisch mit uns ab.',
      },
    ],
    questions: [
      {
        question: 'Soll ich Diagnosen oder Unterlagen mitschicken?',
        answer:
          'Nein. Bitte senden Sie keine Diagnosen oder medizinischen Unterlagen über das Formular. Für die erste Abstimmung genügen Strecke, Tag und Uhrzeit.',
      },
    ],
  },
  flughafentransfer: {
    title: 'Flughafentransfer regional & bundesweit',
    description:
      'Flughafentransfer einfach per WhatsApp oder E-Mail anfragen. Start, Ziel und Abholzeit angeben. SUV bis 6 und Großraumtaxi bis 8 Fahrgäste.',
    heading: 'Von der Haustür zum Flughafen',
    intro:
      'Fragen Sie Ihren Transfer nach Hamburg oder Lübeck an. Hannover, Berlin und weitere Flughäfen fahren wir nach Absprache.',
    rideType: 'Flughafentransfer',
    formTitle: 'Flughafentransfer anfragen',
    formHint: 'Zum Beispiel Flugnummer, Gepäck, Kindersitz oder Rückfahrt',
    sections: [
      {
        title: 'Hin, zurück oder beides',
        text: 'Teilen Sie uns Ihre Abholadresse, den Flughafen und die gewünschte Abholzeit mit. Wir besprechen die Fahrt und die Verfügbarkeit mit Ihnen.',
        items: [
          'Fahrten zum und vom Flughafen',
          'Hin- und Rückfahrt gemeinsam anfragen',
          'Personen und Gepäck vorab abstimmen',
        ],
      },
      {
        title: 'Welche Uhrzeit Sie angeben',
        text: 'Tragen Sie die gewünschte Abholzeit ein. Berücksichtigen Sie die empfohlenen Ankunftszeiten Ihrer Fluggesellschaft. Wenn Sie unsicher sind, rufen Sie uns bitte an.',
      },
      {
        title: 'Wenn wir Sie am Flughafen abholen',
        text: 'Ihre Flugnummer können Sie bei den Wünschen ergänzen. Eine automatische Flugüberwachung findet über diese Website nicht statt. Änderungen teilen Sie uns bitte direkt mit.',
      },
    ],
    questions: [
      {
        question: 'Wie viele Personen und wie viel Gepäck passen mit?',
        answer:
          'Der SUV bietet bis zu 6 Fahrgästen Platz, das Großraumtaxi bis zu 8. Größeres Gepäck und Kindersitze stimmen wir vorab persönlich mit Ihnen ab.',
      },
    ],
  },
} satisfies Record<string, ServicePageContent>;
