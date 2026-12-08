// पेज पूरी तरह लोड होने पर चलने वाला कोड
document.addEventListener("DOMContentLoaded", () => {
  console.log("OP Vishal की वेबसाइट तैयार है!");

  // हर कार्ड पर क्लिक होने का हल्का लॉग (आगे कोई नया फीचर जोड़ना हो तो यहाँ लिख सकते हैं)
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      console.log("क्लिक किया गया:", card.textContent.trim());
    });
  });
});