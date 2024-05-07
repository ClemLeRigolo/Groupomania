// Fonction pour formater l'horodatage du post
export function formatTimestamp(timestamp) {
    const currentDate = new Date();
    const diffMilliseconds = currentDate - new Date(timestamp);
    const diffMinutes = Math.floor(diffMilliseconds / 60000);
  
    if (diffMinutes < 1) {
      return "À l'instant";
    } else if (diffMinutes < 60) {
      return `Il y a ${diffMinutes} minutes`;
    } else if (diffMinutes < 1440) {
      return `Il y a ${Math.floor(diffMinutes / 60)} heures`;
    } else if (diffMinutes < 10080) {
      return `Il y a ${Math.floor(diffMinutes / 1440)} jours`;
    } else {
      const options = { day: "numeric", month: "long", hour: "numeric", hour12: false, minute: "numeric" };
      const formattedDate = new Date(timestamp).toLocaleDateString("fr-FR", options);
      if(formattedDate === "Invalid Date")
        return "Envoi...";
      else
        return formattedDate;
    }
  }