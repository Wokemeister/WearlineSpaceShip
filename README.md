# Wearline SpaceShip

A dependency-free web app for tracking spaceship and rocket maintenance by hours left. Sister app of Airplane Wearline.

## Features
- Add spaceships, then add any number of systems and parts (engines, tanks, thermal protection, life support and more)
- One click on **Add standard parts** loads ~225 parts across 25 systems
- Alarm schedule: **2 h**, **8 h**, **24 h**, **48 h** and **80 h** (crossing 2 h gives a banner and alarm, 80 h a soft beep and notification)
- **Today**, **Week overview** and **Month plan** with material planning (to order, ordered, in stock)
- Two clocks per spaceship: **Mission time** and **Machine time**; each part counts by one of them
- **Mark done** asks for the next interval, labor time and costs
- **History and logs** and **Service costs** tabs, everything editable
- Data is saved in your browser (localStorage)

## Run it
Open `index.html` in a browser. No build step. Everything, including the space background, is inside the single file.

## Publish with GitHub Pages
1. Create a repository and upload `index.html` and `README.md`
2. Settings -> Pages -> Deploy from branch -> `main` / root

> Planning aid only. Real launch vehicle maintenance must follow your approved procedures and certified personnel.
