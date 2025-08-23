import React, { useState } from "react";
import { Phone, LogIn, ClipboardList, Calculator, Calendar, Boxes, CheckCircle } from "lucide-react";

export default function Home() {
  const [mobile, setMobile] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [activeCard, setActiveCard] = useState(null);
  const [registrationStep, setRegistrationStep] = useState("menu");
  const [houseData, setHouseData] = useState({
    name: "",
    mobile: "",
    address: "",
    landmark: "",
    gender: ""
  });
  const [memberData, setMemberData] = useState({
    name: "",
    type: ""
  });
  const [familyMembers, setFamilyMembers] = useState([]);

  const handleChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 10) {
      value = value.slice(0, 10);
    }
    setMobile(value);

    if (value.length < 10) {
      setError("Mobile number must be 10 digits");
    } else {
      setError("");
    }
  };

  const handleLogin = () => {
    if (mobile.length === 10) {
      setLoggedIn(true);
    } else {
      setError("Please enter a valid 10 digit mobile number");
    }
  };

  const handleHouseDataChange = (field, value) => {
    setHouseData(prev => ({ ...prev, [field]: value }));
  };

  const handleMemberDataChange = (field, value) => {
    setMemberData(prev => ({ ...prev, [field]: value }));
  };

  const submitHouseRegistration = () => {
    if (houseData.name && houseData.mobile && houseData.address && houseData.landmark && houseData.gender) {
      if (houseData.mobile.length === 10) {
        setRegistrationStep("membersForm");
        setError("");
      } else {
        setError("Mobile number must be exactly 10 digits");
      }
    } else {
      setError("Please fill all fields");
    }
  };

  const addFamilyMember = () => {
    if (memberData.name && memberData.type) {
      setFamilyMembers(prev => [...prev, { ...memberData, id: Date.now() }]);
      setMemberData({ name: "", type: "" });
      setError("");
    } else {
      setError("Please fill member details");
    }
  };

  const submitMemberRegistration = () => {
    if (familyMembers.length > 0) {
      setRegistrationStep("success");
      setError("");
    } else {
      setError("Please add at least one family member");
    }
  };

  const cards = [
    { id: "registration", title: "Registration", icon: <ClipboardList size={30} className="text-green-700" /> },
    { id: "accounting", title: "Accounting", icon: <Calculator size={30} className="text-green-700" /> },
    { id: "event", title: "Event", icon: <Calendar size={30} className="text-green-700" /> },
    { id: "inventory", title: "Inventory", icon: <Boxes size={30} className="text-green-700" /> },
  ];

  const getCardDescription = (cardId) => {
    switch(cardId) {
      case "registration": return "Manage house and member registrations";
      case "accounting": return "Handle financial records and reports";
      case "event": return "Organize community events and activities";
      case "inventory": return "Track stock and rental management";
      default: return "";
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-b from-green-900 to-green-700 p-4">
      {!loggedIn ? (
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center relative overflow-hidden transition-all duration-300 opacity-100">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 via-green-600 to-green-700"></div>
          
          <div className="mb-6">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/>
              </svg>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-700 to-green-900 bg-clip-text text-transparent mb-2">E-Mahal</h1>
            <h2 className="text-lg font-medium text-green-600 mb-1">بسم الله الرحمن الرحيم</h2>
            <p className="text-gray-500 text-sm">Community Management System</p>
          </div>

          <div className="mb-6">
            <p className="text-gray-600 mb-6 font-medium">Enter your mobile number to continue</p>

            <div className="relative mb-4">
              <div className="flex items-center border-2 border-gray-200 rounded-2xl p-4 bg-gray-50 focus-within:border-green-500 focus-within:bg-white transition-all duration-300">
                <Phone className="text-green-600 mr-3" size={20} />
                <input
                  type="tel"
                  value={mobile}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400"
                  maxLength={10}
                />
              </div>
              {mobile.length > 0 && mobile.length < 10 && (
                <div className="text-xs text-gray-400 mt-1 text-left">
                  {10 - mobile.length} digits remaining
                </div>
              )}
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg border border-red-200">
                {error}
              </p>
            )}

            <button
              onClick={handleLogin}
              disabled={mobile.length !== 10}
              className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                mobile.length === 10 
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg hover:shadow-xl' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <LogIn size={20} /> 
              {mobile.length === 10 ? 'Login to E-Mahal' : 'Enter Mobile Number'}
            </button>
          </div>

          <div className="text-xs text-gray-400 border-t pt-4">
            Secure • Islamic Community Platform • أهلاً وسهلاً
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-2xl w-full h-full max-w-4xl max-h-full overflow-hidden flex flex-col transition-all duration-300 opacity-100 scale-100">
          {!activeCard ? (
            <>
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-10 rounded-full translate-y-12 -translate-x-12"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/>
                      </svg>
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold">E-Mahal Dashboard</h1>
                      <p className="text-green-100 text-sm">Choose your management section</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  {cards.map((card, index) => (
                    <div
                      key={card.id}
                      onClick={() => setActiveCard(card.id)}
                      className="group cursor-pointer bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 relative overflow-hidden transform hover:scale-105 hover:-translate-y-1"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-300"></div>
                      
                      <div className="relative z-10">
                        <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                          {card.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors duration-300 mb-2">
                          {card.title}
                        </h3>
                        <p className="text-gray-500 text-sm group-hover:text-gray-600 transition-colors duration-300">
                          {getCardDescription(card.id)}
                        </p>
                        
                        <div className="mt-4 flex justify-end">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors duration-300">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-t p-6 text-center">
                <p className="text-gray-400 text-sm">
                  السلام عليكم • Welcome to E-Mahal Community Platform
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 p-8 overflow-y-auto">
              <button
                onClick={() => {
                  setActiveCard(null);
                  setRegistrationStep("menu");
                  setError("");
                }}
                className="mb-4 text-green-600 hover:underline flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
                Back
              </button>

              {activeCard === "registration" && (
                <div className="space-y-3 max-w-2xl">
                  {registrationStep === "menu" && (
                    <>
                      <h2 className="text-2xl font-bold text-green-700 mb-6">Registration</h2>
                      <div className="grid gap-4">
                        <div 
                          onClick={() => setRegistrationStep("houseForm")}
                          className="p-4 border rounded-lg hover:bg-green-50 cursor-pointer transition-colors flex items-center gap-3 hover:border-green-300"
                        >
                          <span className="text-2xl">🏠</span>
                          <span className="font-medium">House Registration</span>
                        </div>
                        <div className="p-4 border rounded-lg hover:bg-green-50 cursor-pointer transition-colors flex items-center gap-3 hover:border-green-300">
                          <span className="text-2xl">👨‍👩‍👧</span>
                          <span className="font-medium">House Members Records</span>
                        </div>
                        <div className="p-4 border rounded-lg hover:bg-green-50 cursor-pointer transition-colors flex items-center gap-3 hover:border-green-300">
                          <span className="text-2xl">⚰️</span>
                          <span className="font-medium">Graveyard Records</span>
                        </div>
                        <div className="p-4 border rounded-lg hover:bg-green-50 cursor-pointer transition-colors flex items-center gap-3 hover:border-green-300">
                          <span className="text-2xl">🎂</span>
                          <span className="font-medium">Birth & Death Registration</span>
                        </div>
                        <div className="p-4 border rounded-lg hover:bg-green-50 cursor-pointer transition-colors flex items-center gap-3 hover:border-green-300">
                          <span className="text-2xl">💍</span>
                          <span className="font-medium">Marriage / Divorce Registration</span>
                        </div>
                      </div>
                    </>
                  )}

                  {registrationStep === "houseForm" && (
                    <div>
                      <h2 className="text-2xl font-bold text-green-700 mb-6">House Registration - Section A</h2>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                          <input
                            type="text"
                            value={houseData.name}
                            onChange={(e) => handleHouseDataChange("name", e.target.value)}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                            placeholder="Enter full name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                          <input
                            type="tel"
                            value={houseData.mobile}
                            onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                              handleHouseDataChange("mobile", value);
                            }}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                            placeholder="Enter mobile number"
                            maxLength={10}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                          <select
                            value={houseData.gender}
                            onChange={(e) => handleHouseDataChange("gender", e.target.value)}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                          <textarea
                            value={houseData.address}
                            onChange={(e) => handleHouseDataChange("address", e.target.value)}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                            placeholder="Enter complete address"
                            rows={3}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Landmark</label>
                          <input
                            type="text"
                            value={houseData.landmark}
                            onChange={(e) => handleHouseDataChange("landmark", e.target.value)}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                            placeholder="Enter nearby landmark"
                          />
                        </div>
                        {error && <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</p>}
                        <button
                          onClick={submitHouseRegistration}
                          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition transform hover:scale-105"
                        >
                          Submit & Go to Section B
                        </button>
                      </div>
                    </div>
                  )}

                  {registrationStep === "membersForm" && (
                    <div>
                      <h2 className="text-2xl font-bold text-green-700 mb-6">House Members - Section B</h2>
                      
                      {familyMembers.length > 0 && (
                        <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                          <h3 className="text-md font-semibold text-gray-700 mb-3">Added Members ({familyMembers.length}):</h3>
                          <div className="space-y-2">
                            {familyMembers.map((member) => (
                              <div key={member.id} className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
                                <div>
                                  <span className="font-medium">{member.name}</span>
                                  <span className="text-gray-500 text-sm ml-2">({member.type})</span>
                                </div>
                                <CheckCircle className="text-green-500" size={20} />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Member Name</label>
                          <input
                            type="text"
                            value={memberData.name}
                            onChange={(e) => handleMemberDataChange("name", e.target.value)}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                            placeholder="Enter member name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Member Type</label>
                          <select
                            value={memberData.type}
                            onChange={(e) => handleMemberDataChange("type", e.target.value)}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          >
                            <option value="">Select member type</option>
                            <option value="Man">Man</option>
                            <option value="Women">Women</option>
                            <option value="Children">Children</option>
                          </select>
                        </div>
                        {error && <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</p>}
                        <div className="flex gap-3">
                          <button
                            onClick={addFamilyMember}
                            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition transform hover:scale-105"
                          >
                            Add Member
                          </button>
                          <button
                            onClick={submitMemberRegistration}
                            className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition transform hover:scale-105"
                          >
                            Complete Registration
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {registrationStep === "success" && (
                    <div className="text-center space-y-6 max-w-md mx-auto">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-8">
                        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                          <CheckCircle className="text-green-600" size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-green-800 mb-2">Registration Successful!</h3>
                        <p className="text-green-600">House and member registration has been completed successfully.</p>
                      </div>
                      
                      <div className="bg-gray-50 p-6 rounded-lg text-left">
                        <h4 className="font-semibold text-gray-800 mb-3">Registration Summary:</h4>
                        <div className="space-y-2 text-sm">
                          <div><span className="font-medium">Name:</span> {houseData.name}</div>
                          <div><span className="font-medium">Mobile:</span> {houseData.mobile}</div>
                          <div><span className="font-medium">Gender:</span> {houseData.gender}</div>
                          <div><span className="font-medium">Address:</span> {houseData.address}</div>
                          <div><span className="font-medium">Landmark:</span> {houseData.landmark}</div>
                          <div><span className="font-medium">Family Members:</span> {familyMembers.length}</div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setRegistrationStep("menu");
                          setHouseData({ name: "", mobile: "", address: "", landmark: "", gender: "" });
                          setFamilyMembers([]);
                        }}
                        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition transform hover:scale-105"
                      >
                        Start New Registration
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeCard === "accounting" && (
                <div className="text-center py-12">
                  <Calculator size={64} className="text-green-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-green-700 mb-4">Accounting Module</h2>
                  <p className="text-gray-600">Financial management features coming soon...</p>
                </div>
              )}

              {activeCard === "event" && (
                <div className="text-center py-12">
                  <Calendar size={64} className="text-green-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-green-700 mb-4">Event Management</h2>
                  <p className="text-gray-600">Event organization features coming soon...</p>
                </div>
              )}

              {activeCard === "inventory" && (
                <div className="text-center py-12">
                  <Boxes size={64} className="text-green-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-green-700 mb-4">Inventory Management</h2>
                  <p className="text-gray-600">Stock and rental management features coming soon...</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
