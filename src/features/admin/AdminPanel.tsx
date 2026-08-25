import React, { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addAnimal, deleteAnimal } from "../animals/animalsSlice";
import {
  addCategory,
  deleteCategory,
  fetchCategories,
} from "../categories/categoriesSlice";

const AdminPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const { animals } = useAppSelector((state) => state.animals);
  const { categories } = useAppSelector((state) => state.categories);

  const [activeTab, setActiveTab] = useState<
    "animals" | "categories" | "relations"
  >("categories");
  const [showAddForm, setShowAddForm] = useState(false);

  // ცხოველის ფორმის State-ები
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [priceGEL, setPriceGEL] = useState("");
  const [priceUSD, setPriceUSD] = useState("");
  const [stock, setStock] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // კატეგორიის ფორმის State
  const [categoryName, setCategoryName] = useState("");

  // პირველადი ჩატვირთვისას კატეგორიების წამოღება
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // ცხოველის დამატება
  const handleAnimalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !priceGEL) return;

    dispatch(
      addAnimal({
        name,
        description,
        priceGEL: Number(priceGEL),
        priceUSD: Number(priceUSD),
        stock: Number(stock),
        category: selectedCategory,
        isPopular: false,
      }),
    );

    setName("");
    setDescription("");
    setPriceGEL("");
    setPriceUSD("");
    setStock("");
    setSelectedCategory("");
    setShowAddForm(false);
  };

  // კატეგორიის დამატება
  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryName) return;

    dispatch(addCategory({ name: categoryName, title: categoryName } as any));
    setCategoryName("");
  };

  return (
    <div style={{ display: "flex", minHeight: "80vh", background: "#fff" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          borderRight: "1px solid #eee",
          padding: "30px 15px",
          background: "#fcfcfc",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <button
            onClick={() => setActiveTab("animals")}
            style={{
              padding: "12px 16px",
              textAlign: "left",
              background: activeTab === "animals" ? "#eae5dd" : "transparent",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🐾 Animals
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            style={{
              padding: "12px 16px",
              textAlign: "left",
              background:
                activeTab === "categories" ? "#eae5dd" : "transparent",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🏷️ Categories
          </button>
          <button
            onClick={() => setActiveTab("relations")}
            style={{
              padding: "12px 16px",
              textAlign: "left",
              background: activeTab === "relations" ? "#eae5dd" : "transparent",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🔗 Animals With Categories
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, padding: "40px" }}>
        {/* TAB 1: Categories Management */}
        {activeTab === "categories" && (
          <div>
            <h2
              style={{
                fontSize: "28px",
                fontFamily: "sans-serif",
                marginBottom: "20px",
              }}
            >
              🏷️ Categories Management
            </h2>

            <form
              onSubmit={handleCategorySubmit}
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "30px",
                maxWidth: "400px",
              }}
            >
              <input
                type="text"
                placeholder="ახალი კატეგორიის სახელი (მაგ: Dogs)"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
                style={{
                  padding: "8px",
                  flex: 1,
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#2ecc71",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                დამატება
              </button>
            </form>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
                maxWidth: "600px",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#f7fafc",
                    borderBottom: "2px solid #edf2f7",
                  }}
                >
                  <th
                    style={{
                      padding: "12px",
                      color: "#718096",
                      fontSize: "12px",
                    }}
                  >
                    ID
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      color: "#718096",
                      fontSize: "12px",
                    }}
                  >
                    Category Name
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      color: "#718096",
                      fontSize: "12px",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {categories?.map((cat: any, index: number) => (
                  <tr
                    key={cat.id}
                    style={{ borderBottom: "1px solid #edf2f7" }}
                  >
                    {/* თანმიმდევრული ნუმერაცია ID-ს ნაცვლად */}
                    <td style={{ padding: "12px", color: "#4a5568" }}>
                      #{index + 1}
                    </td>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                      {cat.title || cat.name || "უსახელო"}
                    </td>
                    <td style={{ padding: "12px" }}>
                      <button
                        onClick={() => dispatch(deleteCategory(cat.id))}
                        style={{
                          background: "#e74c3c",
                          color: "white",
                          border: "none",
                          padding: "5px 10px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        წაშლა
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: Animals With Categories */}
        {activeTab === "relations" && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
              }}
            >
              <h2
                style={{
                  fontSize: "28px",
                  fontFamily: "sans-serif",
                  margin: 0,
                }}
              >
                Animals With Categories
              </h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                style={{
                  background: "#4a5568",
                  color: "white",
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: "bold",
                }}
              >
                {showAddForm ? "დახურვა" : "Add Animal to Category"}
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleAnimalSubmit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  marginBottom: "30px",
                  background: "#f8f9fa",
                  padding: "20px",
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <h3 style={{ margin: "0 0 10px 0" }}>
                  ახალი ცხოველის დამატება
                </h3>
                <input
                  type="text"
                  placeholder="სახელი"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{ padding: "8px" }}
                />

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  style={{ padding: "8px" }}
                >
                  <option value="">აირჩიე კატეგორია</option>
                  {categories?.map((cat: any) => (
                    <option key={cat.id} value={cat.title || cat.name}>
                      {cat.title || cat.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="ფასი (GEL)"
                  value={priceGEL}
                  onChange={(e) => setPriceGEL(e.target.value)}
                  required
                  style={{ padding: "8px" }}
                />
                <input
                  type="number"
                  placeholder="მარაგი"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  style={{ padding: "8px" }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "10px",
                    background: "#2ecc71",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  დამატება
                </button>
              </form>
            )}

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#f7fafc",
                    borderBottom: "2px solid #edf2f7",
                  }}
                >
                  <th
                    style={{
                      padding: "12px",
                      color: "#718096",
                      fontSize: "12px",
                    }}
                  >
                    Relation ID
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      color: "#718096",
                      fontSize: "12px",
                    }}
                  >
                    Animal ID + Name
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      color: "#718096",
                      fontSize: "12px",
                    }}
                  >
                    Category Name
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      color: "#718096",
                      fontSize: "12px",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {animals.map((animal, idx) => (
                  <tr
                    key={animal.id}
                    style={{ borderBottom: "1px solid #edf2f7" }}
                  >
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#4a5568",
                        fontSize: "14px",
                      }}
                    >
                      #{idx + 1}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        fontWeight: "bold",
                        fontSize: "14px",
                      }}
                    >
                      #{animal.id} {animal.name}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#4a5568",
                        fontSize: "14px",
                      }}
                    >
                      {animal.category || "Uncategorized"}
                    </td>
                    <td style={{ padding: "16px 12px" }}>
                      <button
                        onClick={() => dispatch(deleteAnimal(animal.id))}
                        style={{
                          background: "#e74c3c",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        წაშლა
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: Animals */}
        {activeTab === "animals" && (
          <div>
            <h2>🐾 Animals List</h2>
            <p style={{ color: "#666" }}>
              სულ სისტემაშია {animals.length} ცხოველი.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
