# 🛠️ QA Complaint Management System  

A comprehensive **React-based web application** for managing quality assurance complaints across restaurant brands and warehouse/distribution centers.  

---

## Demo Link
https://68bdee314a93e984dd1ff0bb--taqticstask.netlify.app/

## 📋 Overview  
The **QA Complaint Management System** provides a streamlined process for submitting, tracking, and managing quality-related complaints.  
It features a **user-friendly interface** with step-by-step forms, real-time validation, and a **dashboard** for viewing submitted complaints.  

---

## 🚀 Features  
- **Dual Complaint Types**: Support for both Restaurant and Warehouse complaints  
- **Step-by-Step Forms**: Guided form completion with progress indicators  
- **Real-time Validation**: Built with Formik + Yup  
- **Responsive Design**: Mobile-friendly using PrimeReact components  
- **State Management**: Redux Toolkit + Redux Persist  
- **Dashboard**: Tabbed interface for managing complaints  
- **Professional UI**: Gradient themes, smooth animations  

---

## 🛠️ Tech Stack  
- **Frontend**: React 18 (functional components + hooks)  
- **State Management**: Redux Toolkit + Redux Persist  
- **Form Handling**: Formik + Yup  
- **UI Components**: PrimeReact  
- **Icons**: React Icons + PrimeIcons  
- **Routing**: React Router DOM  
- **HTTP Client**: Axios  
- **Styling**: CSS3 + PrimeFlex grid system  

---

## 📦 Installation  

```bash
# Clone repository
git clone <repository-url>
cd qa-complaint-system

# Install dependencies
npm install

# Start development server
npm start
```

Now open [http://localhost:3000](http://localhost:3000) in your browser.  





## 📝 Usage Guide  

### 1️⃣ Submitting a Complaint  
1. **Select Complaint Type**: Restaurant or Warehouse  
2. **Complete Location Information**  
   - Restaurant: Select brand, product, and store details  
   - Warehouse: Enter warehouse and manager details  
3. **Provide Complaint Details**  
4. **Add Contact Information**  
5. **Submit Complaint**  

### 2️⃣ Complaint Types Supported  
**Restaurant Complaints**  
- Food Poisoning (with investigation report)  
- Foreign Materials (with material type)  
- Food Safety / Quality / Service Issues  
- Cleanliness & Hygiene  
- Packaging Issues  

**Warehouse Complaints**  
- Damaged Goods  
- Temperature Control Issues  
- Expired Products  
- Inventory Mismatch  
- Pest Control  
- Improper Storage Conditions  
- Delivery & Logistics Issues  
- Safety Violations  

### 3️⃣ Dashboard Features  
- Tabbed interface (Restaurant vs Warehouse)  
- Complaint Cards with details  
- Status Badges (Submitted, In Progress, Resolved, Rejected)  
- Search & Filter  
- Export functionality (ready for implementation)  

---

## 🔧 Configuration  


### Redux Persist  
Configuration in `src/app/store.js`:  

```js
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['complaintForm']
};
```

---

## 🎨 Customization  

### Theming  
Edit `src/styles/theme.css`:  

```css
:root {
  --primary-gradient: linear-gradient(90deg, #0066bf 0%, #a64091 100%);
  --secondary-color: #4a90e2;
  --accent-color: #a64091;
}
```

### Adding New Complaint Types  
- Update `src/utils/constants.js`  
- Modify validation schemas in `src/utils/validators.js`  
- Update `ComplaintTypeSection`  

---

## 📱 Responsive Design  
Optimized for:  
- 💻 Desktop (1200px+)  
- 📱 Tablets (768px–1199px)  
- 📲 Mobile (<768px)  

---

## 🔌 API Integration Ready  

Example `src/services/api.js`:  

```js
export const submitComplaint = async (complaintData) => {
  try {
    const response = await api.post('/complaints', complaintData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
```

---

## 🚦 Available Scripts  

```bash
npm run dev   # Runs the dev server
npm build   # Builds for production
npm test    # Runs tests
npm eject   # Ejects config (one-way)
```

---

## 📊 Performance Features  
- ⚡ Lazy Loading  
- 🔄 Optimized Redux Renders  
- 🖼️ Image Optimization  

---

✨ This project is built with **modern React practices** and follows **industry best practices** for scalability and maintainability.  
