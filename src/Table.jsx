
import { useState } from "react";

function GestionEtudiants() {
  const [etudiants, setEtudiants] = useState([]);
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [filiere, setFiliere] = useState("");
  const [selection, setSelection] = useState(-1);
  const [modeModification, setModeModification] = useState(false);

  function handleNomChange(event) {
    setNom(event.target.value);
  }

  function handlePrenomChange(event) {
    setPrenom(event.target.value);
  }

  function handleFiliereChange(event) {
    setFiliere(event.target.value);
  }

  function handleAjouter(event) {
    event.preventDefault();

    if (nom !== "" && prenom !== "" && filiere !== "") {
      if (modeModification) {
        setEtudiants(
          etudiants.map((etudiant, index) =>
            index === selection
              ? { nom: nom, prenom: prenom, filiere: filiere }
              : etudiant
          )
        );

        setModeModification(false);
        setSelection(-1);
      } else {
        setEtudiants([
          ...etudiants,
          { nom: nom, prenom: prenom, filiere: filiere }
        ]);
      }

      setNom("");
      setPrenom("");
      setFiliere("");
    }
  }

  function handleModifier(index) {
    setNom(etudiants[index].nom);
    setPrenom(etudiants[index].prenom);
    setFiliere(etudiants[index].filiere);
    setSelection(index);
    setModeModification(true);
  }

  function handleSupprimer(index) {
    setEtudiants(
      etudiants.filter((etudiant, i) => i !== index)
    );

    setSelection(-1);
    setModeModification(false);
    setNom("");
    setPrenom("");
    setFiliere("");
  }

  function handleModifierSelection() {
    if (selection !== -1) {
      handleModifier(selection);
    }
  }

  function handleSupprimerSelection() {
    if (selection !== -1) {
      handleSupprimer(selection);
    }
  }

  return (
    <>
      <h2>Gestion des étudiants</h2>

      <form onSubmit={handleAjouter}>
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={handleNomChange}
        />

        <input
          type="text"
          placeholder="Prénom"
          value={prenom}
          onChange={handlePrenomChange}
        />

        <input
          type="text"
          placeholder="Filière"
          value={filiere}
          onChange={handleFiliereChange}
        />

        <button type="submit">
          {modeModification ? "Enregistrer la modification" : "Ajouter"}
        </button>
      </form>

      <h2>Liste des étudiants</h2>

      <table>
        <thead>
          <tr>
            <th>Sélection</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Filière</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {etudiants.map((etudiant, index) => (
            <tr key={index}>
              <td>
                <input
                  type="radio"
                  name="etudiant"
                  checked={selection === index}
                  disabled={modeModification}
                  onChange={() => setSelection(index)}
                />
              </td>

              <td>{etudiant.nom}</td>
              <td>{etudiant.prenom}</td>
              <td>{etudiant.filiere}</td>

              <td>
                <button
                  type="button"
                  onClick={() => handleModifier(index)}
                >
                  Modifier
                </button>

                <button
                  type="button"
                  className="supprimer"
                  onClick={() => handleSupprimer(index)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button type="button" onClick={handleModifierSelection}>
        Modifier la sélection
      </button>

      <button type="button" className="supprimer" onClick={handleSupprimerSelection}>
        Supprimer la sélection
      </button>
    </>
  );
}

export default GestionEtudiants;
