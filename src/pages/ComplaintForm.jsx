import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { FaAnglesRight } from "react-icons/fa6";
import { IoRestaurant } from "react-icons/io5";
import { FcFactory } from "react-icons/fc";

import {
  submitComplaint,
  resetForm,
  setLocationType,
} from "../features/complaintFormSlice";
import RestaurantComplaintForm from "../components/RestaurantComplaintForm";
import WarehouseComplaintForm from "../components/WarehouseComplaintForm";
import GradientButton from "../components/GradientButton";
import Loader from "../components/Loader"; 
import { LOCATION_TYPES } from "../utils/constants";
import {
  contactInfoValidation,
  storeDetailsValidation,
  warehouseDetailsValidation,
} from "../utils/validators";
import Footer from "../components/footer";

const ComplaintForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const formData = useSelector((state) => state.complaintForm);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);

  const getValidationSchema = () => {
    const baseSchema = { contactInformation: contactInfoValidation };

    if (formData.locationType === LOCATION_TYPES.RESTAURANT) {
      return Yup.object({
        ...baseSchema,
        brand: Yup.string().required("Brand is required"),
        selectedProduct: Yup.string().required("Product is required"),
        storeDetails: storeDetailsValidation,
        complaintType: Yup.string().required("Complaint type is required"),
        unitType: Yup.string().required("Unit type is required"),
      });
    }

    if (formData.locationType === LOCATION_TYPES.WAREHOUSE) {
      return Yup.object({
        ...baseSchema,
        warehouseDetails: warehouseDetailsValidation,
        complaintType: Yup.string().required("Complaint type is required"),
        unitType: Yup.string().required("Unit type is required"),
      });
    }

    return Yup.object(baseSchema);
  };

  const formik = useFormik({
    initialValues: formData,
    validationSchema: getValidationSchema(),
    enableReinitialize: true,
    onSubmit: (values) => {
       
      if (Object.keys(formik.errors).length === 0) {
        setIsLoading(true);
        dispatch(submitComplaint());
        dispatch(resetForm());
       setTimeout(()=>{
        setIsLoading(false);
        navigate("/success");
       },1000)
      } else {
        const allTouched = {};
        Object.keys(values).forEach((key) => {
          if (values[key] && typeof values[key] === "object") {
            allTouched[key] = {};
            Object.keys(values[key]).forEach((subKey) => {
              allTouched[key][subKey] = true;
            });
          } else {
            allTouched[key] = true;
          }
        });
        formik.setTouched(allTouched);
      }
    },
  });

  const handleFormSubmit = () => {
    setFormSubmitted(true);
    formik.handleSubmit();
  };

  const handleLocationSelect = (type) => {
    dispatch(setLocationType(type));
    setShowForm(true);
  };

  if (isLoading) {
    return (
      <Loader 
        isLoading={true}
        message="Please Wait"
        backdrop={true}
        size="xlarge"
        type="circle"
      />
    );
  }

  if (!showForm) {
    const locationCards = [
      {
        type: LOCATION_TYPES.RESTAURANT,
        icon: <IoRestaurant size={48} />,
        title: "Restaurant Complaint",
        description:
          "Report issues related to food quality, service, or facilities at our restaurants",
      },
      {
        type: LOCATION_TYPES.WAREHOUSE,
        icon: <FcFactory size={48} />,
        title: "Warehouse Complaint",
        description:
          "Report issues related to distribution, storage, or product handling at our facilities",
      },
    ];

    return (
      <div className="complaint-form">
        <div className="text-center mb-6">
          <h1>QA Complaint Form</h1>
          <p className="text-gray-600">
            Select the type of complaint you'd like to submit
          </p>
        </div>

        <div className="grid">
          {locationCards.map((card) => (
            <div className="col-12 md:col-6" key={card.type}>
              <Card
                className="location-card h-full"
                style={{ borderRadius: 20 }}
                onClick={() => handleLocationSelect(card.type)}
              >
                <div className="text-center">
                  <div className="location-emoji">{card.icon}</div>
                  <h2>{card.title}</h2>
                  <p>{card.description}</p>
                  <GradientButton
                    text="Select"
                    icon={<FaAnglesRight />}
                    className="mt-3"
                    style={{
                      background: "transparent",
                      border: "2px solid transparent",
                      borderImage:
                        "linear-gradient(60deg, rgb(0, 102, 191), rgb(166, 64, 145))",
                      borderImageSlice: 1,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLocationSelect(card.type);
                    }}
                  />
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center">
          <GradientButton
            text="View Dashboard"
            onClick={() => navigate("/dashboard")}
            size="large"
            style={{ background: "transparent", border: "2px solid #0066bf", color: "#0066bf" }}
          />
        </div>

        <Footer/>
      </div>
    );
  }

  return (
    <div className="complaint-form">
      <div className="flex align-items-center mb-1">
        <Button
          icon="pi pi-arrow-left"
          className="p-button-text p-button-plain mr-3"
          onClick={() => setShowForm(false)}
        />
        <h1>{formData.locationType}</h1>
      </div>

      <form onSubmit={formik.handleSubmit}>
        {formData.locationType === LOCATION_TYPES.RESTAURANT ? (
          <RestaurantComplaintForm
            errors={formik.errors}
            touched={formik.touched}
            onSubmit={handleFormSubmit}
            formSubmitted={formSubmitted}
          />
        ) : (
          <WarehouseComplaintForm
            errors={formik.errors}
            touched={formik.touched}
            onSubmit={handleFormSubmit}
            formSubmitted={formSubmitted}
          />
        )}
      </form>
      <Footer/>
    </div>
  );
};

export default ComplaintForm;