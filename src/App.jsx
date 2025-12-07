import { useState, useRef, useEffect } from 'react'
import './App.css'

// Fonction pour créer des sons avec Web Audio API
function playSound(type) {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  switch(type) {
    case 'add':
      // Son joyeux pour ajouter
      oscillator.frequency.setValueAtTime(523, audioContext.currentTime); // Do
      oscillator.frequency.setValueAtTime(659, audioContext.currentTime + 0.1); // Mi
      oscillator.frequency.setValueAtTime(784, audioContext.currentTime + 0.2); // Sol
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
      break;
    case 'remove':
      // Son descendant pour retirer
      oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.2);
      break;
    case 'reset':
      // Son dramatique pour vider le panier
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.5);
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
      break;
    case 'citation':
      // Son magique pour les citations
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
      break;
    case 'graal':
      // Son épique pour le Graal
      oscillator.type = 'sine';
      const notes = [523, 659, 784, 1047]; // Do Mi Sol Do
      notes.forEach((note, i) => {
        oscillator.frequency.setValueAtTime(note, audioContext.currentTime + i * 0.15);
      });
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.8);
      break;
    case 'konami':
      // Son rétro 8-bit
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(880, audioContext.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(1760, audioContext.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.4);
      break;
    case 'secret':
      // Son mystérieux
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.3);
      gainNode.gain.setValueAtTime(0.25, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.4);
      break;
    default:
      break;
  }
}

// Code Konami : ↑↑↓↓←→←→BA
const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

function PizzaCard(props) {
  return (
    <li key={props.pizza.name} className="card">
      <h3>{props.pizza.name}</h3>
      <p>{props.pizza.prix} €</p>
    </li>
  )
}

function App() {
  const [panier, setPanier] = useState({}); // Panier détaillé { nomProduit: quantité }
  const [total, setTotal] = useState(0); // State pour le total du panier
  const [message, setMessage] = useState(''); // Message humoristique
  const [animation, setAnimation] = useState(''); // Animation du panier
  const [easterEgg, setEasterEgg] = useState(''); // Easter egg actif
  const [clickCount, setClickCount] = useState(0); // Compteur de clics sur le titre
  const [konamiIndex, setKonamiIndex] = useState(0); // Index du code Konami
  const [graalFound, setGraalFound] = useState(false); // Le Graal a été trouvé ?
  const [jaugeGras, setJaugeGras] = useState(0); // Jauge de gras Karadoc
  const [showRoue, setShowRoue] = useState(false); // Afficher la roue de la fortune
  const [roueSpin, setRoueSpin] = useState(false); // Animation de la roue
  const [pizzaGagnee, setPizzaGagnee] = useState(null); // Pizza gagnée à la roue
  const [succes, setSucces] = useState([]); // Succès débloqués
  const [showPanier, setShowPanier] = useState(false); // Afficher le détail du panier
  const [totalItems, setTotalItems] = useState(0); // Nombre total d'items commandés (pour succès)

  const messagesAjout = [
    "C'est pas faux !",
    "Le gras, c'est la vie !",
    "Excellent choix, Sire !",
    "Par Crom !",
    "On va se faire péter la sous-ventrière !",
  ];

  const messagesRetrait = [
    "On en a gros...",
    "Vous êtes sûr ?",
    "C'est la disette...",
    "Même Perceval aurait gardé ça...",
  ];

  const messagesReset = [
    "PAYS DE GALLES INDÉPENDANT !",
    "C'est une catastrophe !",
    "Tout est perdu !",
    "Le royaume s'effondre !",
  ];

  // Easter Eggs par montant
  const easterEggs = {
    42: { message: "🌌 La réponse à la grande question sur la vie, l'univers et le reste !", type: "graal" },
    100: { message: "🍖 BANQUET ROYAL ! Karadoc approuve ce festin !", type: "secret" },
    69: { message: "😏 Ah, je vois que vous êtes un homme de culture...", type: "secret" },
    13: { message: "🐱 Vendredi 13 ? Mauvais présage au château...", type: "secret" },
    666: { message: "😈 Par les forces du mal ! Le Répurgateur arrive !", type: "graal" },
    1: { message: "🥲 Un euro ? C'est la misère au royaume...", type: "secret" },
  };

  // Code Konami listener
  useEffect(() => {
    function handleKeyDown(e) {
      const key = e.key;
      if (key === KONAMI_CODE[konamiIndex]) {
        const newIndex = konamiIndex + 1;
        setKonamiIndex(newIndex);
        if (newIndex === KONAMI_CODE.length) {
          // Konami code complet !
          playSound('konami');
          setGraalFound(true);
          setEasterEgg('🏆 CODE KONAMI ACTIVÉ ! Vous avez trouvé le Saint Graal ! +30 vies (ou pizzas)');
          setKonamiIndex(0);
          setTimeout(() => setEasterEgg(''), 5000);
        }
      } else {
        setKonamiIndex(0);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIndex]);

  // Fonction pour cliquer sur le titre
  function handleTitleClick() {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount === 5) {
      playSound('secret');
      setEasterEgg('🗡️ "Alors, la pluie, ça mouille. Le feu, ça brûle. Et le gras, ça graisse." - Karadoc');
      setTimeout(() => setEasterEgg(''), 4000);
    } else if (newCount === 10) {
      playSound('graal');
      setEasterEgg('👑 VOUS ÊTES MAINTENANT ROI DE LOGRES ! (ou pas)');
      setTimeout(() => setEasterEgg(''), 4000);
      setClickCount(0);
    }
  }

  const [citation, setCitation] = useState(() => {
    const citations = [
      // Perceval
      { texte: "C'est pas faux.", auteur: "Perceval" },
      { texte: "On en a gros !", auteur: "Perceval" },
      { texte: "C'est pas l'homme qui prend la mer, c'est la mer qui prend l'homme.", auteur: "Perceval" },
      { texte: "Je suis pas sûr de comprendre le sens de la question.", auteur: "Perceval" },
      { texte: "Sire, on en a gros !", auteur: "Perceval" },
      { texte: "Faut pas respirer la compote, ça fait tousser.", auteur: "Perceval" },
      { texte: "J'ai une piste... Nan, je déconne, j'ai pas de piste.", auteur: "Perceval" },
      { texte: "C'est écrit... en latin. Nan je déconne, c'est écrit en... en lettres.", auteur: "Perceval" },
      { texte: "Le problème c'est qu'on sait pas ce qu'on cherche.", auteur: "Perceval" },
      { texte: "Ah non mais moi les trucs un peu bâtards comme ça, j'aime pas trop.", auteur: "Perceval" },
      { texte: "Mais vous avez pas honte ? Y'a des gens qui essayent de dormir ici !", auteur: "Perceval" },
      { texte: "J'suis venu vous dire que c'était la guerre. Voilà, j'vous l'ai dit.", auteur: "Perceval" },
      
      // Karadoc
      { texte: "Le gras, c'est la vie.", auteur: "Karadoc" },
      { texte: "Moi j'dis qu'on devrait commencer par la bouffe.", auteur: "Karadoc" },
      { texte: "Quand je pense à la soupe au lard qu'on s'est tapé hier...", auteur: "Karadoc" },
      { texte: "J'ai les crocs !", auteur: "Karadoc" },
      { texte: "Le jour où j'ai découvert le gras, ça a changé ma vie.", auteur: "Karadoc" },
      { texte: "Faut manger cinq fruits et légumes par jour. Moi je mange cinq fruits et légumes par repas.", auteur: "Karadoc" },
      { texte: "Ah bah ça, pour bouffer, ils sont là, mais pour bosser, y'a plus personne !", auteur: "Karadoc" },
      { texte: "Y'a que dalle à grailler dans ce bled !", auteur: "Karadoc" },
      { texte: "Moi, ma femme, elle me gave.", auteur: "Karadoc" },
      { texte: "Si y'a pas de lard, c'est même pas la peine.", auteur: "Karadoc" },
      
      // Arthur
      { texte: "Faut arrêter ces conneries de fin du monde à chaque fois qu'on pète de travers.", auteur: "Arthur" },
      { texte: "Mais c'est pas possible d'être aussi con !", auteur: "Arthur" },
      { texte: "C'est pas compliqué pourtant !", auteur: "Arthur" },
      { texte: "Y'a pas de quoi être fier...", auteur: "Arthur" },
      { texte: "Qu'est-ce que c'est que ce binz ?", auteur: "Arthur" },
      { texte: "Je suis entouré de bras cassés !", auteur: "Arthur" },
      { texte: "C'est pas bientôt fini ce bordel ?", auteur: "Arthur" },
      { texte: "Mais comment j'ai pu m'entourer de bras cassés pareils ?", auteur: "Arthur" },
      { texte: "Je vais péter un plomb.", auteur: "Arthur" },
      { texte: "Je suis fatigué.", auteur: "Arthur" },
      
      // Léodagan
      { texte: "Ah mais je conteste pas, je constate.", auteur: "Léodagan" },
      { texte: "On va tous crever.", auteur: "Léodagan" },
      { texte: "Catapultez-moi ça et qu'on n'en parle plus.", auteur: "Léodagan" },
      { texte: "Vous inquiétez pas, la connerie c'est pas mortel.", auteur: "Léodagan" },
      { texte: "Si ça se trouve, c'est une connerie, mais en attendant, moi ça m'a réveillé.", auteur: "Léodagan" },
      { texte: "Dites, est-ce que quelqu'un m'écoute ici ?", auteur: "Léodagan" },
      { texte: "J'en ai marre de ces paysans de merde !", auteur: "Léodagan" },
      
      // Lancelot
      { texte: "Je préfère de loin le terme de 'chevalier au grand cœur'.", auteur: "Lancelot" },
      { texte: "L'honneur d'un chevalier n'a pas de prix.", auteur: "Lancelot" },
      { texte: "Mon cœur est pur.", auteur: "Lancelot" },
      
      // Dame Séli
      { texte: "Ah bah bravo !", auteur: "Dame Séli" },
      { texte: "Vous êtes vraiment tous des bons à rien.", auteur: "Dame Séli" },
      { texte: "Léodagan ! Tu m'écoutes quand je te parle ?", auteur: "Dame Séli" },
      
      // Bohort
      { texte: "C'est vraiment pas très gentil ça...", auteur: "Bohort" },
      { texte: "Je ne supporte pas la violence.", auteur: "Bohort" },
      { texte: "J'ai un peu peur...", auteur: "Bohort" },
      
      // Le Père Blaise
      { texte: "Qu'est-ce que c'est que ce bordel encore ?", auteur: "Père Blaise" },
      { texte: "Je suis pas votre secrétaire !", auteur: "Père Blaise" },
      
      // Yvain et Gauvain
      { texte: "C'est quand même pas banal comme situation.", auteur: "Yvain" },
      { texte: "C'est clair !", auteur: "Gauvain" },
      
      // Guethenoc et Roparzh
      { texte: "Oh la la, c'est le bordel !", auteur: "Guethenoc" },
      { texte: "Faut voir ça avec le patron.", auteur: "Roparzh" },
      
      // Merlin
      { texte: "MERDE !", auteur: "Merlin" },
      { texte: "C'est technique.", auteur: "Merlin" },
      
      // Le Répurgateur
      { texte: "Fiat lux !", auteur: "Le Répurgateur" },
    ];
    return citations[Math.floor(Math.random() * citations.length)];
  });

  const citations = [
    // Perceval
    { texte: "C'est pas faux.", auteur: "Perceval" },
    { texte: "On en a gros !", auteur: "Perceval" },
    { texte: "C'est pas l'homme qui prend la mer, c'est la mer qui prend l'homme.", auteur: "Perceval" },
    { texte: "Je suis pas sûr de comprendre le sens de la question.", auteur: "Perceval" },
    { texte: "Sire, on en a gros !", auteur: "Perceval" },
    { texte: "Faut pas respirer la compote, ça fait tousser.", auteur: "Perceval" },
    { texte: "J'ai une piste... Nan, je déconne, j'ai pas de piste.", auteur: "Perceval" },
    { texte: "C'est écrit... en latin. Nan je déconne, c'est écrit en... en lettres.", auteur: "Perceval" },
    { texte: "Le problème c'est qu'on sait pas ce qu'on cherche.", auteur: "Perceval" },
    { texte: "Ah non mais moi les trucs un peu bâtards comme ça, j'aime pas trop.", auteur: "Perceval" },
    { texte: "Mais vous avez pas honte ? Y'a des gens qui essayent de dormir ici !", auteur: "Perceval" },
    { texte: "J'suis venu vous dire que c'était la guerre. Voilà, j'vous l'ai dit.", auteur: "Perceval" },
    
    // Karadoc
    { texte: "Le gras, c'est la vie.", auteur: "Karadoc" },
    { texte: "Moi j'dis qu'on devrait commencer par la bouffe.", auteur: "Karadoc" },
    { texte: "Quand je pense à la soupe au lard qu'on s'est tapé hier...", auteur: "Karadoc" },
    { texte: "J'ai les crocs !", auteur: "Karadoc" },
    { texte: "Le jour où j'ai découvert le gras, ça a changé ma vie.", auteur: "Karadoc" },
    { texte: "Faut manger cinq fruits et légumes par jour. Moi je mange cinq fruits et légumes par repas.", auteur: "Karadoc" },
    { texte: "Ah bah ça, pour bouffer, ils sont là, mais pour bosser, y'a plus personne !", auteur: "Karadoc" },
    { texte: "Y'a que dalle à grailler dans ce bled !", auteur: "Karadoc" },
    { texte: "Moi, ma femme, elle me gave.", auteur: "Karadoc" },
    { texte: "Si y'a pas de lard, c'est même pas la peine.", auteur: "Karadoc" },
    
    // Arthur
    { texte: "Faut arrêter ces conneries de fin du monde à chaque fois qu'on pète de travers.", auteur: "Arthur" },
    { texte: "Mais c'est pas possible d'être aussi con !", auteur: "Arthur" },
    { texte: "C'est pas compliqué pourtant !", auteur: "Arthur" },
    { texte: "Y'a pas de quoi être fier...", auteur: "Arthur" },
    { texte: "Qu'est-ce que c'est que ce binz ?", auteur: "Arthur" },
    { texte: "Je suis entouré de bras cassés !", auteur: "Arthur" },
    { texte: "C'est pas bientôt fini ce bordel ?", auteur: "Arthur" },
    { texte: "Mais comment j'ai pu m'entourer de bras cassés pareils ?", auteur: "Arthur" },
    { texte: "Je vais péter un plomb.", auteur: "Arthur" },
    { texte: "Je suis fatigué.", auteur: "Arthur" },
    
    // Léodagan
    { texte: "Ah mais je conteste pas, je constate.", auteur: "Léodagan" },
    { texte: "On va tous crever.", auteur: "Léodagan" },
    { texte: "Catapultez-moi ça et qu'on n'en parle plus.", auteur: "Léodagan" },
    { texte: "Vous inquiétez pas, la connerie c'est pas mortel.", auteur: "Léodagan" },
    { texte: "Si ça se trouve, c'est une connerie, mais en attendant, moi ça m'a réveillé.", auteur: "Léodagan" },
    { texte: "Dites, est-ce que quelqu'un m'écoute ici ?", auteur: "Léodagan" },
    { texte: "J'en ai marre de ces paysans de merde !", auteur: "Léodagan" },
    
    // Lancelot
    { texte: "Je préfère de loin le terme de 'chevalier au grand cœur'.", auteur: "Lancelot" },
    { texte: "L'honneur d'un chevalier n'a pas de prix.", auteur: "Lancelot" },
    { texte: "Mon cœur est pur.", auteur: "Lancelot" },
    
    // Dame Séli
    { texte: "Ah bah bravo !", auteur: "Dame Séli" },
    { texte: "Vous êtes vraiment tous des bons à rien.", auteur: "Dame Séli" },
    { texte: "Léodagan ! Tu m'écoutes quand je te parle ?", auteur: "Dame Séli" },
    
    // Bohort
    { texte: "C'est vraiment pas très gentil ça...", auteur: "Bohort" },
    { texte: "Je ne supporte pas la violence.", auteur: "Bohort" },
    { texte: "J'ai un peu peur...", auteur: "Bohort" },
    
    // Le Père Blaise
    { texte: "Qu'est-ce que c'est que ce bordel encore ?", auteur: "Père Blaise" },
    { texte: "Je suis pas votre secrétaire !", auteur: "Père Blaise" },
    
    // Yvain et Gauvain
    { texte: "C'est quand même pas banal comme situation.", auteur: "Yvain" },
    { texte: "C'est clair !", auteur: "Gauvain" },
    
    // Guethenoc et Roparzh
    { texte: "Oh la la, c'est le bordel !", auteur: "Guethenoc" },
    { texte: "Faut voir ça avec le patron.", auteur: "Roparzh" },
    
    // Merlin
    { texte: "MERDE !", auteur: "Merlin" },
    { texte: "C'est technique.", auteur: "Merlin" },
    
    // Le Répurgateur
    { texte: "Fiat lux !", auteur: "Le Répurgateur" },
  ];

  function nouvelleCitation() {
    playSound('citation');
    const nouvelleCit = citations[Math.floor(Math.random() * citations.length)];
    setCitation(nouvelleCit);
  }

  // Fonction pour afficher un message temporaire
  function showMessage(messages) {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    setMessage(msg);
    setTimeout(() => setMessage(''), 2000);
  }

  // Animation du panier
  function animatePanier(type) {
    setAnimation(type);
    setTimeout(() => setAnimation(''), 300);
  }

  const pizzas = [
    { name: 'A-Kadoc', prix: 12, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop', personnage: 'Kadoc', description: 'Tomate, mozzarella, champignons, olives. Simple mais efficace, comme son inspiration.' },
    { name: 'Zbradaraldjan', prix: 13, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop', personnage: 'Perceval', description: 'Sauce mystère, ingrédients exotiques. Personne ne sait vraiment ce qu\'il y a dedans.' },
    { name: "Coco l'Asticot", prix: 13, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=300&h=200&fit=crop', personnage: 'Guethenoc', description: 'Lardon, oignons, pommes de terre. La pizza du paysan.' },
    { name: 'Grelottine', prix: 14, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=300&h=200&fit=crop', personnage: 'Bohort', description: 'Légumes frais, fromage de chèvre. Délicate comme un chevalier sensible.' },
    { name: 'Petits Pédestres', prix: 15, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop', personnage: 'Arthur', description: 'Tomate, anchois, câpres. Pour ceux qui marchent vers leur destin.' },
    { name: 'CPasFaux', prix: 25, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop', personnage: 'Perceval', description: 'Toutes les viandes, triple fromage. La vérité absolue de la pizza.' },
    { name: "L'Excalibur", prix: 18, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300&h=200&fit=crop', personnage: 'Arthur', description: 'Bœuf noble, roquette, parmesan. Seul le roi peut la manier.' },
    { name: "L'Attila", prix: 16, image: 'https://images.unsplash.com/photo-1600628421055-4d30de868b8f?w=300&h=200&fit=crop', personnage: 'Attila', description: 'Viande hachée épicée, piments, oignons. Elle ravage tout sur son passage.' },
  ];

  const boissons = [
    { name: 'Potion de Fécondité', prix: 5, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=200&fit=crop', personnage: 'Merlin', description: 'Breuvage mystique aux herbes secrètes. Effets non garantis.' },
    { name: 'Hydromel du Pays de Galles', prix: 4, image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300&h=200&fit=crop', personnage: 'Père de Arthur', description: 'Miel fermenté importé. PAYS DE GALLES INDÉPENDANT !' },
    { name: 'Vin Burgonde', prix: 6, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300&h=200&fit=crop', personnage: 'Léodagan', description: 'Vin rouge corsé de Burgondie. À consommer avec modération (ou pas).' },
    { name: 'Eau du Puits', prix: 1, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=200&fit=crop', personnage: 'Guethenoc', description: 'De l\'eau. Juste de l\'eau. Pour les temps difficiles.' },
  ];

  // Liste des succès possibles
  const listeSucces = [
    { id: 'first_pizza', nom: '🍕 Première bouchée', condition: (items) => items >= 1, description: 'Commander votre première pizza' },
    { id: 'five_items', nom: '🎯 Apprenti glouton', condition: (items) => items >= 5, description: 'Commander 5 items' },
    { id: 'ten_items', nom: '👑 Chevalier de la Table Ronde', condition: (items) => items >= 10, description: 'Commander 10 items' },
    { id: 'twenty_items', nom: '🏰 Seigneur du Banquet', condition: (items) => items >= 20, description: 'Commander 20 items' },
    { id: 'karadoc', nom: '🥓 Disciple de Karadoc', condition: (items, gras) => gras >= 50, description: 'Atteindre 50% de jauge de gras' },
    { id: 'full_gras', nom: '🍖 LE GRAS C\'EST LA VIE', condition: (items, gras) => gras >= 100, description: 'Remplir la jauge de gras' },
    { id: 'fortune', nom: '🎰 Tentez votre chance', condition: (items, gras, fortune) => fortune, description: 'Utiliser la roue de la fortune' },
    { id: 'graal', nom: '🏆 Quête du Graal', condition: (items, gras, fortune, graal) => graal, description: 'Trouver le Saint Graal' },
    { id: 'misere', nom: '💧 C\'est la misère', condition: (items, gras, fortune, graal, misere) => misere, description: 'Avoir exactement 1€ dans le panier' },
  ];
  // Fonction pour vérifier les Easter Eggs
  function checkEasterEgg(newTotal) {
    if (easterEggs[newTotal]) {
      const egg = easterEggs[newTotal];
      playSound(egg.type);
      setEasterEgg(egg.message);
      setTimeout(() => setEasterEgg(''), 4000);
      return true;
    }
    return false;
  }

  // Fonction pour vérifier les succès
  function checkSucces(newTotalItems, newGras, usedFortune = false, newTotal = 0) {
    const nouveauxSucces = [...succes];
    const isMisere = newTotal === 1;
    listeSucces.forEach(s => {
      if (!nouveauxSucces.includes(s.id) && s.condition(newTotalItems, newGras, usedFortune, graalFound, isMisere)) {
        nouveauxSucces.push(s.id);
        playSound('graal');
        setEasterEgg(`🏆 Succès débloqué : ${s.nom}`);
        setTimeout(() => setEasterEgg(''), 3000);
      }
    });
    setSucces(nouveauxSucces);
  }

  // Fonction pour ajouter au panier
  function ajouter(item) {
    playSound('add');
    const newPanier = { ...panier };
    newPanier[item.name] = (newPanier[item.name] || 0) + 1;
    setPanier(newPanier);
    
    const newTotal = total + item.prix;
    setTotal(newTotal);
    
    const newTotalItems = totalItems + 1;
    setTotalItems(newTotalItems);
    
    // Augmenter la jauge de gras (100% avec 6 articles)
    const newGras = Math.min(100, jaugeGras + 17);
    setJaugeGras(newGras);
    
    showMessage(messagesAjout);
    animatePanier('bounce');
    checkEasterEgg(newTotal);
    checkSucces(newTotalItems, newGras, false, newTotal);
    
    // Nouvelle citation à chaque ajout
    const nouvelleCit = citations[Math.floor(Math.random() * citations.length)];
    setCitation(nouvelleCit);
  }

  // Fonction pour retirer du panier (sans descendre sous 0)
  function retirer(item) {
    if (panier[item.name] && panier[item.name] > 0) {
      playSound('remove');
      const newPanier = { ...panier };
      newPanier[item.name] -= 1;
      if (newPanier[item.name] === 0) delete newPanier[item.name];
      setPanier(newPanier);
      
      setTotal(total - item.prix);
      showMessage(messagesRetrait);
      animatePanier('shake');
      
      // Diminuer la jauge de gras
      setJaugeGras(Math.max(0, jaugeGras - 3));
    }
  }

  // Fonction pour vider le panier
  function reset() {
    if (total > 0) {
      playSound('reset');
      setTotal(0);
      setPanier({});
      setJaugeGras(0);
      showMessage(messagesReset);
      animatePanier('explode');
    }
  }

  // Fonction roue de la fortune
  function spinRoue() {
    if (roueSpin) return;
    setPizzaGagnee(null); // Reset le résultat précédent
    setRoueSpin(true);
    playSound('citation');
    
    setTimeout(() => {
      const randomPizza = pizzas[Math.floor(Math.random() * pizzas.length)];
      setPizzaGagnee(randomPizza);
      setRoueSpin(false);
      playSound('graal');
      checkSucces(totalItems, jaugeGras, true);
    }, 2000);
  }

  // Fermer la roue et reset
  function fermerRoue() {
    setShowRoue(false);
    setPizzaGagnee(null);
  }

  // Obtenir tous les produits pour la roue
  const tousLesProduits = [...pizzas, ...boissons];

  // Calculer le nombre total d'articles dans le panier
  const nombreArticles = Object.values(panier).reduce((sum, qty) => sum + qty, 0);

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="logo">🏰</div>
        <h1 onClick={handleTitleClick} style={{ cursor: 'pointer', userSelect: 'none' }}>
          {graalFound ? '🏆 ' : ''}Pizzeria des semis croustillants{graalFound ? ' 🏆' : ''}
        </h1>
        <div className="header-actions">
          <button className="btn-roue" onClick={() => setShowRoue(true)}>🎰 Roue</button>
          <span className="succes-count">🏆 {succes.length}/{listeSucces.length}</span>
        </div>
      </header>
      
      {/* Easter Egg message */}
      {easterEgg && (
        <div className="easter-egg">
          {easterEgg}
        </div>
      )}
      
      {/* Jauge de Gras */}
      <div className="jauge-container">
        <div className="jauge-label">
          <span>🥓 Jauge de Gras</span>
          <span>{jaugeGras}%</span>
        </div>
        <div className="jauge-bar">
          <div className="jauge-fill" style={{ width: `${jaugeGras}%` }}></div>
        </div>
        {jaugeGras >= 100 && <p className="jauge-max">🍖 LE GRAS, C'EST LA VIE ! - Karadoc</p>}
      </div>
      
      {/* Citation Kaamelott */}
      <div className="citation">
        <p>"{citation.texte}"</p>
        <p className="auteur">— {citation.auteur}</p>
        <button onClick={nouvelleCitation}>Autre citation</button>
      </div>
      
      {/* Affichage du total du panier */} 
      <div className={`panier ${animation}`}>
        <div className="panier-header" onClick={() => setShowPanier(!showPanier)}>
          <h2>🛒 Panier : {total} €</h2>
          <span className="panier-toggle">{showPanier ? '▼' : '▲'} {nombreArticles} article(s)</span>
        </div>
        
        {showPanier && Object.keys(panier).length > 0 && (
          <div className="panier-details">
            {Object.entries(panier).map(([nom, quantite]) => {
              const produit = tousLesProduits.find(p => p.name === nom);
              return (
                <div key={nom} className="panier-item">
                  <span className="panier-item-name">{nom}</span>
                  <span className="panier-item-qty">x{quantite}</span>
                  <span className="panier-item-prix">{produit ? produit.prix * quantite : 0} €</span>
                </div>
              );
            })}
          </div>
        )}
        
        {message && <p className="message">{message}</p>}
        <button onClick={reset}>Vider le panier</button>
      </div>

      {/* Menu des pizzas */}
      <h2 className="section-title">🍕 Nos Pizzas</h2>
      <ul className="menu">
        {pizzas.map((pizza, index) => (
          <li key={pizza.name} className="card" style={{ animationDelay: `${index * 0.1}s` }}>
            <img src={pizza.image} alt={pizza.name} className="card-image" />
            <div className="card-content">
              <h3>{pizza.name}</h3>
              <p className="card-description">{pizza.description}</p>
              <p className="card-prix">{pizza.prix} €</p>
              
              {/* Boutons + et - */}
              <div className="card-actions">
                <button onClick={() => retirer(pizza)}>-</button>
                <span className="card-qty">{panier[pizza.name] || 0}</span>
                <button onClick={() => ajouter(pizza)}>+</button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Menu des boissons */}
      <h2 className="section-title">🧪 Nos Potions & Breuvages</h2>
      <ul className="menu">
        {boissons.map((boisson, index) => (
          <li key={boisson.name} className="card boisson" style={{ animationDelay: `${index * 0.1}s` }}>
            <img src={boisson.image} alt={boisson.name} className="card-image" />
            <div className="card-content">
              <h3>{boisson.name}</h3>
              <p className="card-description">{boisson.description}</p>
              <p className="card-prix">{boisson.prix} €</p>
              
              {/* Boutons + et - */}
              <div className="card-actions">
                <button onClick={() => retirer(boisson)}>-</button>
                <span className="card-qty">{panier[boisson.name] || 0}</span>
                <button onClick={() => ajouter(boisson)}>+</button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Succès */}
      <div className="succes-section">
        <h2 className="section-title">🏆 Succès</h2>
        <div className="succes-grid">
          {listeSucces.map(s => (
            <div key={s.id} className={`succes-item ${succes.includes(s.id) ? 'unlocked' : 'locked'}`}>
              <span className="succes-icon">{succes.includes(s.id) ? s.nom.split(' ')[0] : '🔒'}</span>
              <span className="succes-name">{succes.includes(s.id) ? s.nom : '???'}</span>
              <span className="succes-desc">{s.description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Roue de la Fortune */}
      {showRoue && (
        <div className="modal-overlay" onClick={fermerRoue}>
          <div className="modal-content roue-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={fermerRoue}>✕</button>
            <h2>🎰 Roue de la Fortune</h2>
            <p>Vous ne savez pas quoi choisir ? Laissez le destin décider !</p>
            
            <div className={`roue ${roueSpin ? 'spinning' : ''}`}>
              🍕
            </div>
            
            {pizzaGagnee && !roueSpin && (
              <div className="roue-resultat">
                <h3>Le destin a choisi :</h3>
                <p className="roue-pizza">{pizzaGagnee.name}</p>
                <p>{pizzaGagnee.description}</p>
                <button onClick={() => { ajouter(pizzaGagnee); fermerRoue(); }}>
                  Ajouter au panier ({pizzaGagnee.prix} €)
                </button>
                <button className="btn-spin" onClick={spinRoue} style={{marginTop: '10px'}}>Relancer la roue !</button>
              </div>
            )}
            
            {!pizzaGagnee && !roueSpin && (
              <button className="btn-spin" onClick={spinRoue}>Tourner la roue !</button>
            )}
            
            {roueSpin && <p className="spinning-text">Le destin réfléchit...</p>}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>🏰 Pizzeria des Semis Croustillants - Royaume de Logres</p>
          <p className="footer-quote">"Le gras, c'est la vie." - Karadoc</p>
          <p className="footer-copy">© 507 après J.-C. - Tous droits réservés au Roi Arthur</p>
        </div>
      </footer>
    </>
  );
}

export default App