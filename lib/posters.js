import { posterImageAssets } from "./poster-image-assets.js";

const img = (folder, file, caption) => {
  const assets = posterImageAssets[`${folder}/${file}`];
  if (!assets) throw new Error(`Missing poster derivative metadata for ${folder}/${file}`);
  return {
    src: assets.gallery.path,
    width: assets.gallery.width,
    height: assets.gallery.height,
    cardSrc: assets.card.path,
    cardWidth: assets.card.width,
    cardHeight: assets.card.height,
    caption,
  };
};
const project = (slug, title, subtitle, overview, deliverables, gallery, cardImage) => ({
  slug, title, category: "Social Media Posters", year: "2026", image: cardImage.src, imageWidth: cardImage.width, imageHeight: cardImage.height, cardImage: cardImage.cardSrc, cardImageWidth: cardImage.cardWidth, cardImageHeight: cardImage.cardHeight,
  views: "", likes: "", real: true, client: title, role: "Social media campaign",
  subtitle, overview: [overview], deliverables, gallery,
});

export const posterProjects = [
  project("poster-al-azef-coffee", "Al Azef Coffee", "Coffee brand social campaigns.", "A varied set of product, retail and seasonal coffee posts for one recognizable coffee brand.", ["Product posts", "Retail campaign", "Seasonal creative"], [
    img(1,"000.jpg","Coffee product in store"), img(1,"0000.jpg","Coffee campaign artwork"), img(1,"00000.jpg","Coffee bag in cafe"), img(1,"000000.jpg","Seasonal promotion"), img(1,"22.jpg","Retail product post"), img(1,"23.jpg","Coffee campaign post"), img(1,"24.jpg","Coffee lifestyle post"), img(1,"25.jpg","Coffee product post"), img(1,"بوستر 2.jpg","Coffee product promotion"), img(1,"بوستر 4.jpg","Coffee product post"), img(1,"Untitled-6.jpg","Coffee viewing campaign"), img(1,"Untitled-7.jpg","Coffee listening campaign"), img(1,"Untitled-12.jpg","Coffee origin campaign"), img(1,"Untitled-13.jpg","Coffee purchase campaign"), img(1,"Untitled-14.jpg","Coffee brand post"), img(1,"Untitled-18.jpg","Store location post"), img(1,"Untitled-20.jpg","Coffee campaign"), img(1,"Untitled-21.jpg","Coffee brand campaign")
  ], img(1,"000.jpg","Al Azef Coffee")),
  project("poster-altagrade", "AltaGrade Advisory", "Arabic social campaign for advisory and education services.", "Posts cover business advisory, supplier access, education, travel, research support and the service platform.", ["Business advisory", "Education services", "Travel and services"], [
    img(3,"Untitled-1.jpg","Business growth post"),img(3,"Untitled-5.jpg","Starting a business post"),img(3,"Untitled-6.jpg","SEO question post"),img(3,"Untitled-7.jpg","Business analysis post"),img(3,"Untitled-8.jpg","Advisory service post"),img(3,"Untitled-9.jpg","University study post"),img(3,"Untitled-10.jpg","Business decision post"),img(3,"Untitled-11.jpg","Data analysis post"),img(3,"Untitled-12.jpg","Supplier network post"),img(3,"Untitled-13.jpg","Vehicle choice post"),img(3,"Untitled-14.jpg","Service platform post"),img(3,"Untitled-15.jpg","University admission post"),img(3,"Untitled-16.1.jpg","University admission services"),img(3,"Untitled-16.jpg","University admissions post"),img(3,"Untitled-17.jpg","Academic support post"),img(3,"Untitled-18.jpg","Academic services post"),img(3,"Untitled-19.jpg","Service overview post"),img(3,"Untitled-21.jpg","International services post")
  ], img(3,"Untitled-1.jpg","AltaGrade Advisory")),
  project("poster-learnmed", "LearnMed Academy", "Medical education platform social campaign.", "Posts promote online medical study, platform features, courses and a launch offer.", ["Medical education", "Platform promotion"], [
    img(7,"1.jpg","Online medical study post"),img(7,"2.jpg","Exam preparation post"),img(7,"2 (1).jpg","Course platform post"),img(7,"3.jpg","Medical course promotion"),img(7,"3 (1).jpg","Platform launch post"),img(7,"4.jpg","Study anywhere post"),img(7,"5.jpg","Digital platform post"),img(7,"6.jpg","Course announcement"),img(7,"13.jpg","Course subscription offer")
  ], img(7,"1.jpg","LearnMed Academy")),
  project("poster-real-estate", "Real Estate", "Real-estate and home-construction campaign.", "Property listings, real-estate investment and residential construction posts grouped into one real-estate set.", ["Property listings", "Investment posts", "Construction campaign"], [
    img(6,"1.jpg","Residential listing"),img(6,"2.jpg","Investment post"),img(6,"3.jpg","Property listing"),img(6,"4.jpg","Residential project"),img(6,"5.jpg","Investment campaign"),img(6,"6.jpg","Property campaign"),img(6,"8.jpg","Residential property post"),img(6,"7.jpg","Home construction campaign"),img(6,"9.jpg","Residential project campaign"),img(6,"10.jpg","Contracting brand post")
  ], img(6,"8.jpg","Real Estate")),
  project("poster-eleven-seven", "Eleven Seven Agency", "Digital marketing social campaign.", "Creative focused on lead generation, campaign planning and agency services.", ["Digital marketing", "Lead generation"], [
    img(5,"1.jpg","Agency campaign artwork"),img(5,"2.jpg","Marketing results post"),img(5,"22.jpg","Agency services grid"),img(5,"3.jpg","Competitive advantage post"),img(5,"4.1.jpg","Campaign planning post"),img(5,"5.jpg","Marketing services post")
  ], img(5,"1.jpg","Eleven Seven Agency")),
  project("poster-8x-crm", "8X CRM", "Arabic social campaign for customer management.", "Five posts frame common CRM challenges and present the platform as a way to bring customer operations together.", ["CRM awareness", "Product benefits"], [
    img(4,"2.jpg","CRM challenge post"),img(4,"3.jpg","Customer communication post"),img(4,"4.jpg","Customer service post"),img(4,"5.jpg","CRM benefits post"),img(4,"6.jpg","CRM comparison post")
  ], img(4,"5.jpg","8X CRM")),
  project("poster-campaign-social-media", "Campaign Social Media", "Eight campaign posts for finance, retail and property brands.", "A grouped campaign set brings together the ValU, Amazon, Halan, Forsa, B.TECH, Tasahile, Contact Now and Tokko posters.", ["ValU", "Amazon", "Halan", "Forsa", "B.TECH", "Tasahile", "Contact Now", "Tokko"], [
    img(2,"3.jpg","ValU installment service post"),img(2,"5.jpg","Amazon retail financing post"),img(2,"Untitled-18.jpg","Halan lifestyle campaign post"),img(2,"Untitled-20.jpg","Forsa installment offer post"),img(2,"Untitled-25.jpg","B.TECH retail offer post"),img(2,"Untitled-26.jpg","Tasahile installment service post"),img(2,"Untitled-27.jpg","Contact Now installment service post"),img(2,"Untitled-32.jpg","Tokko property technology post")
  ], img(2,"3.jpg","Campaign Social Media")),
];
