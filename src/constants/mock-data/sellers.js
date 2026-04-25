const sellers = Array.from({ length: 50 }, (_, index) => {
  const id = index + 1;
  const phone = `912340${String(id).padStart(4, "0")}`;
  const gstSuffix = String(id).padStart(2, "0");
  const panSuffix = String(id + 50).padStart(4, "0");

  return {
    id: `SEL-${String(id).padStart(3, "0")}`,
    name: `Seller ${id}`,
    address: `${id * 8} Industrial Area, Howrah, West Bengal`,
    phone,
    gst: `19PQRSX${gstSuffix}L1Z${(id % 9) + 1}`,
    pan: `PQRSX${panSuffix}L`,
    email: `seller${id}@example.com`,
    sundryCreditor: 8000 + id * 900,
  };
});

export default sellers;
