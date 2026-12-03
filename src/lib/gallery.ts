export type GalleryImage = { src: string; alt: string };
export type Album = { slug: string; title: string; description: string; service: string; images: GalleryImage[] };

const photo = (name: string, alt: string): GalleryImage => ({src: `/images/realisations/${name}.webp`, alt});
const previous = (name: string, alt: string): GalleryImage => ({src: `/images/projects-web/${name}.jpg`, alt});

export const albums: Album[] = [
  {slug: "covering-moto", title: "Covering moto", description: "Des lignes aux détails : découvrez nos personnalisations de motos, des finitions mates aux motifs sur mesure.", service: "covering-moto", images: [
    photo("moto-fleurs-ensemble", "Moto sportive bleue avec covering à fleurs roses"),
    photo("moto-mate-atelier", "Moto de tourisme avec covering sombre dans l’atelier"),
    photo("moto-fleurs-reservoir", "Réservoir de moto bleue décoré de fleurs roses"),
    photo("moto-mate-face", "Vue de face d’une moto avec finition mate"),
    photo("moto-fleurs-flanc", "Motif floral sur le carénage d’une moto"),
    photo("moto-mate-exterieur", "Moto équipée de bagages avec finition mate"),
    photo("moto-fleurs-detail", "Détail d’un motif floral sur la carrosserie de moto"),
    photo("moto-mate-profil", "Vue de profil d’une moto personnalisée"),
    photo("moto-fleurs-graphisme", "Détail graphique du réservoir bleu et rose"),
    photo("moto-mate-detail", "Détail de finition sombre du carénage"),
    previous("IMG_0789", "Détail arrière de moto avec covering violet"),
    previous("IMG_0795", "Réservoir de moto avec covering violet"),
    previous("IMG_0801", "Finition brillante d’une moto Yamaha"),
  ]},
  {slug: "covering-voiture", title: "Covering voiture", description: "Découvrez les habillages de carrosserie, les finitions mates et les personnalisations automobiles réalisées par APEX LINER.", service: "covering-automobile", images: [
    photo("auto-noire-atelier", "Voiture noire dans l’atelier APEX LINER"),
    photo("audi-covering", "Audi blanche avec bandes noires de covering"),
    photo("audi-capot", "Détail de bande noire de covering sur le capot Audi"),
    photo("audi-arriere", "Détail du covering arrière d’une Audi blanche"),
    photo("auto-detail-mat-01", "Finition mate et raccord de carrosserie automobile"),
    photo("auto-detail-mat-02", "Finition mate au niveau d’un panneau automobile"),
    previous("IMG_0935", "BMW gris mat devant un bâtiment"),
    previous("IMG_0490", "Détail de finition covering automobile"),
    previous("IMG_0750", "Covering automobile sur véhicule gris mat"),
  ]},
  {slug: "finition-carbone", title: "Finition carbone", description: "Personnalisation des détails intérieurs et extérieurs avec des films à aspect carbone, pour une finition sportive et soignée.", service: "finition-carbone", images: [
    photo("console-carbone-01", "Console centrale automobile avec finition aspect carbone"),
    photo("retro-carbone", "Coque de rétroviseur avec finition aspect carbone"),
    photo("console-carbone-detail", "Détail des commandes et du film aspect carbone"),
    photo("console-carbone-02", "Vue de la console et du tableau de bord personnalisés"),
  ]},
  {slug: "films-solaires", title: "Films solaires", description: "Nos réalisations sur les vitrages de bâtiments, bureaux et commerces, pour le confort et l’intimité.", service: "film-solaire-batiment", images: [
    previous("IMG_0344", "Vitrages de bâtiment avec film solaire"),
    previous("IMG_0410", "Film d’intimité sur vitrages intérieurs"),
    previous("IMG_0223", "Maison avec vitrages traités"),
    previous("IMG_0446", "Vitrage extérieur avec film sombre réfléchissant"),
    previous("IMG_0498", "Vitrage extérieur avec film teinté"),
    previous("IMG_0508", "Entrée moderne avec vitrage traité"),
  ]},
  {slug: "marquage-publicitaire", title: "Marquage publicitaire", description: "Exemples de marquage sur vitrines, véhicules et grands formats pour les professionnels.", service: "marquage-publicitaire-vehicules", images: [
    previous("marquage-publicitaire-van", "Marquage publicitaire sur véhicule utilitaire"),
    previous("IMG_0323", "Marquage commercial sur vitrine"),
    previous("IMG_0397", "Pose de visuel grand format"),
    previous("IMG_0322", "Façade commerciale avec vitrine habillée"),
    previous("IMG_0400-mirror-crop", "Films adhésifs sur vitrages Aqua Parc"),
  ]},
];
export const getAlbum = (slug: string) => albums.find(album => album.slug === slug);
