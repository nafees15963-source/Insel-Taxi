# Skripte für die 3D-Bilder

Mit diesen Python-Skripten wurden die Bilder in `public/relief`, `public/ratzeburg` und `public/fahrzeuge` berechnet. Der Betrieb der Website braucht sie nicht.

`alles.sh` rechnet alle Bilder, danach wandelt `python web.py ../../public` sie in WebP um. Kleine Bildfehler an den Autos wurden danach von Hand retuschiert.

Benötigt: mitsuba, numpy, scipy, pillow, shapely, mapbox_earcut, requests, pyarrow. Die heruntergeladenen Höhen-, Gebäude- und Routendaten sind nicht im Repository. Quellen: `docs/QUELLEN.md`.
