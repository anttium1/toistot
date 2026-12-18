# Toistot – treeniloki iPhoneen

Kuntosaliliikkeiden sarjojen ja toistojen seurantaan tehty sovellus. Se asennetaan iPhonen
Koti-valikkoon, eikä Applen kehittäjämaksua tarvita. Uudelleenasennusta ei tarvita, ja sovellus
toimii ilman nettiyhteyttä. Kaikki merkinnät tallentuvat vain puhelimeen.

## Käyttö

1. **Ohjelma → + Uusi treeni:** anna treenille nimi (esim. *Jalkapäivä* tai *Päivä A*), valitse liikkeet ja järjestä ne.
2. **Treeni:** valitse treeni, päivä ja kuntosali. Sali on valmiiksi sama kuin viime kerralla. Valinnan jälkeen
   näet heti jokaisen liikkeen viime kerran tulokset.
3. **Aloita treeni:** jokaisen liikkeen kohdalla näkyy viime kerran sarjat rinnakkain tämän kerran sarjojen kanssa.
   Paino ja toistot on valmiiksi täytetty viime kerran mukaan. ↑ tarkoittaa, että sarja oli parempi kuin viimeksi.
4. **Lopeta treeni**, kun olet valmis. Historiasta voit avata treenin uudelleen (*Jatka tätä treeniä*), jos jokin sarja unohtui.

Jos kävit samassa liikkeessä eri saleilla, vertailukohtana on viimeisin kerta samalla salilla. Jos liikettä ei ole tehty
sillä salilla, vertailuna on viimeisin kerta millä tahansa salilla.

## Tiedostot

| Tiedosto | Mitä se on |
|---|---|
| `index.html` | Itse sovellus |
| `sw.js` | Pitää sovelluksen puhelimessa, jotta se aukeaa ilman nettiä |
| `manifest.webmanifest` | Sovelluksen nimi ja kuvake Koti-valikkoa varten |
| `icon-*.png` | Kuvakkeet |

## 1. Julkaise sovellus GitHub Pagesiin (kerran, ilmainen)

iPhone tarvitsee sovelluksen https-osoitteesta. Sen voi ladata vain kerran.

1. Luo ilmainen tili osoitteessa github.com (jos sinulla ei vielä ole).
2. Paina oikeasta yläkulmasta **+ → New repository**. Nimeksi esim. `toistot`, valitse **Public** ja paina **Create repository**.
3. Paina linkkiä **uploading an existing file**. Vedä kaikki tämän kansion tiedostot selainikkunaan
   (pura zip ensin Macilla tuplaklikkaamalla) ja paina **Commit changes**.
4. Avaa **Settings → Pages**. Valitse kohtaan *Source* **Deploy from a branch**, haaraksi **main** ja kansioksi **/ (root)**. Paina **Save**.
5. Odota minuutti tai kaksi. Sovellus löytyy osoitteesta
   `https://KÄYTTÄJÄNIMESI.github.io/toistot/`

Koodi on julkisesti nähtävillä, mutta treenitietosi eivät koskaan päädy GitHubiin. Ne ovat vain puhelimessasi.

## 2. Asenna iPhoneen

1. Avaa osoite iPhonen **Safarissa**.
2. Paina **Jaa**-painiketta ja valitse **Lisää Koti-valikkoon**.
3. Avaa sovellus kerran uudesta kuvakkeesta, kun netti on päällä. Sen jälkeen se toimii myös ilman verkkoa.

Käytä sovellusta aina Koti-valikon kuvakkeesta. Safarin välilehdellä tehdyt merkinnät eivät siirry kuvakkeen kautta avattavaan sovellukseen.

## Varmuuskopiot

Merkinnät ovat puhelimen selainmuistissa. Ne häviävät, jos poistat kuvakkeen tai tyhjennät
Safarin sivustotiedot (Asetukset → Safari → Tyhjennä historia ja verkkosivustojen data).

- **Tiedot → Ota varmuuskopio** tallentaa kaiken yhteen tiedostoon. Tallenna se esim. Tiedostot-appiin tai iCloud Driveen.
- **Tiedot → Palauta varmuuskopiosta** lukee tiedoston takaisin, esimerkiksi uudessa puhelimessa.
- **Tiedot → Vie taulukkona (CSV)** avautuu Numbersissa tai Excelissä.

Sovellus muistuttaa, jos varmuuskopiosta on yli 30 päivää.

## Sovelluksen päivittäminen

Jos muutat `index.html`:ää, nosta myös `sw.js`:n alussa olevaa versionumeroa
(esim. `toistot-v2` → `toistot-v3`) ja lataa tiedostot uudelleen GitHubiin. Puhelin hakee uuden version
taustalla, kun avaat sovelluksen nettiyhteyden ollessa päällä. Muutos näkyy seuraavalla avauskerralla.
Treenitiedot säilyvät päivityksessä.
