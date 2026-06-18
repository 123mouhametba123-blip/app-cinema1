import { injectStyles, cssCommun, cssReservation } from '../../styles.js';
import { getSession } from '../../auth.js';
import { navigate } from '../../router.js';
import { FILMS } from '../../data.js';

const horaires = ['12:30', '15:00', '17:45', '20:00', '22:30'];
const dates = ['Aujourd\'hui', 'Demain', 'Après-demain'];
const unavailableSeats = new Set([3, 5, 9, 12, 17, 22, 28, 31]);
let selectedSeats = new Set();
let filmSelection = null;
let dateSelection = dates[0];
let horaireSelection = horaires[0];
let messageConfirmation = '';

const buildSeatGrid = () => {
  return Array.from({ length: 40 }, (_, index) => {
    const seatNumber = index + 1;
    const classes = ['siege'];
    if (unavailableSeats.has(seatNumber)) classes.push('indisponible');
    if (selectedSeats.has(seatNumber)) classes.push('selected');
    return `
      <button type="button" class="${classes.join(' ')}" data-seat="${seatNumber}" ${unavailableSeats.has(seatNumber) ? 'disabled' : ''}>
        ${seatNumber}
      </button>
    `;
  }).join('');
};

const Reservation = () => {
  injectStyles('style-commun', cssCommun);
  injectStyles('style-reservation', cssReservation);

  selectedSeats = new Set();
  messageConfirmation = '';
  dateSelection = dates[0];
  horaireSelection = horaires[0];

  const params = new URLSearchParams(window.location.hash.slice(1).split('?')[1] || '');
  const filmParam = params.get('film');
  filmSelection = FILMS.find((film) => film.titre === decodeURIComponent(filmParam || '')) || FILMS[0];

  return `
    <div class="page-reservation">
      <div class="reservation-entete">
        <h1>Réservez vos places de cinéma</h1>
        <p>Choisissez un film, une séance, puis sélectionnez vos sièges pour valider votre réservation.</p>
      </div>

      <div class="reservation-contenu">
        <section class="reservation-card">
          <h2>Détails de la réservation</h2>

          <div class="form-group">
            <label for="film-select">Film</label>
            <select id="film-select">
              ${FILMS.map((film) => `
                <option value="${encodeURIComponent(film.titre)}" ${film.titre === filmSelection.titre ? 'selected' : ''}>
                  ${film.titre} • ${film.genre} • ${film.duree}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="form-group">
            <label for="date-select">Date</label>
            <select id="date-select">
              ${dates.map((date) => `
                <option value="${date}" ${date === dateSelection ? 'selected' : ''}>${date}</option>
              `).join('')}
            </select>
          </div>

          <div class="form-group">
            <label for="horaire-select">Horaire</label>
            <select id="horaire-select">
              ${horaires.map((horaire) => `
                <option value="${horaire}" ${horaire === horaireSelection ? 'selected' : ''}>${horaire}</option>
              `).join('')}
            </select>
          </div>

          <div class="form-group">
            <label>Choisissez vos sièges</label>
            <div class="reservation-grid" id="reservation-grid">
              ${buildSeatGrid()}
            </div>
            <div class="legende">
              <span><span class="puce disponible"></span> Disponible</span>
              <span><span class="puce selected"></span> Sélectionné</span>
              <span><span class="puce indisponible"></span> Indisponible</span>
            </div>
          </div>

          <button class="btn-principal" id="btn-valider">Valider la réservation</button>
          <div id="reservation-result"></div>
        </section>

        <aside class="reservation-sidebar">
          <h2>Récapitulatif</h2>
          <div class="reservation-summary">
            <p>Film sélectionné :</p>
            <p><strong id="resume-film">${filmSelection.titre}</strong></p>
            <p>Date :</p>
            <p><strong id="resume-date">${dateSelection}</strong></p>
            <p>Horaire :</p>
            <p><strong id="resume-horaire">${horaireSelection}</strong></p>
            <p>Sièges :</p>
            <p><strong id="resume-sieges">Aucun siège sélectionné</strong></p>
          </div>
        </aside>
      </div>
    </div>
  `;
};

Reservation.afterRender = () => {
  if (!getSession()) { navigate('/connexion'); return; }

  const filmSelect = document.getElementById('film-select');
  const dateSelect = document.getElementById('date-select');
  const horaireSelect = document.getElementById('horaire-select');
  const grid = document.getElementById('reservation-grid');
  const resumeFilm = document.getElementById('resume-film');
  const resumeDate = document.getElementById('resume-date');
  const resumeHoraire = document.getElementById('resume-horaire');
  const resumeSieges = document.getElementById('resume-sieges');
  const result = document.getElementById('reservation-result');

  const refreshSummary = () => {
    resumeFilm.textContent = filmSelection.titre;
    resumeDate.textContent = dateSelection;
    resumeHoraire.textContent = horaireSelection;
    resumeSieges.textContent = selectedSeats.size > 0
      ? Array.from(selectedSeats).sort((a,b) => a - b).join(', ')
      : 'Aucun siège sélectionné';
  };

  filmSelect?.addEventListener('change', (e) => {
    const valeur = decodeURIComponent(e.target.value);
    filmSelection = FILMS.find((film) => film.titre === valeur) || FILMS[0];
    refreshSummary();
  });

  dateSelect?.addEventListener('change', (e) => {
    dateSelection = e.target.value;
    refreshSummary();
  });

  horaireSelect?.addEventListener('change', (e) => {
    horaireSelection = e.target.value;
    refreshSummary();
  });

  grid?.addEventListener('click', (e) => {
    const seat = e.target.closest('.siege');
    if (!seat || seat.classList.contains('indisponible')) return;

    const number = Number(seat.dataset.seat);
    if (selectedSeats.has(number)) {
      selectedSeats.delete(number);
      seat.classList.remove('selected');
    } else {
      selectedSeats.add(number);
      seat.classList.add('selected');
    }
    refreshSummary();
  });

  document.getElementById('btn-valider')?.addEventListener('click', () => {
    if (selectedSeats.size === 0) {
      result.innerHTML = '<div class="success-message">Veuillez choisir au moins un siège avant de valider.</div>';
      return;
    }

    messageConfirmation = `Réservation confirmée pour ${filmSelection.titre} le ${dateSelection} à ${horaireSelection}. Sièges : ${Array.from(selectedSeats).sort((a,b) => a - b).join(', ')}.`;
    result.innerHTML = `<div class="success-message">${messageConfirmation}</div>`;
    selectedSeats.clear();
    document.querySelectorAll('.siege.selected').forEach((btn) => btn.classList.remove('selected'));
    refreshSummary();
  });

  refreshSummary();
};

export default Reservation;
