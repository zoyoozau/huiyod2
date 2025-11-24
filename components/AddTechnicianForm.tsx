import React, { useState } from 'react';
import { Image as ImageIcon, Wrench } from 'lucide-react';
import { api } from '../services/api';

interface AddTechnicianFormProps {
  onSubmit: () => void;
  onCancel: () => void;
}

export const AddTechnicianForm: React.FC<AddTechnicianFormProps> = ({ onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [expertise, setExpertise] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [priceDescription, setPriceDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('expertise', expertise);
        formData.append('description', description);
        formData.append('location', location);
        formData.append('contactInfo', contactInfo);
        formData.append('priceDescription', priceDescription);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        const result = await api.createTechnician(formData);
        if (result) {
            onSubmit();
        } else {
            alert('Failed to create technician. Please try again.');
        }
    } catch (error) {
        console.error(error);
        alert('An error occurred.');
    } finally {
        setIsSubmitting(false);
    }
  };

  const inputClassName = "w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm";

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8 my-8 border-t-4 border-blue-600">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
            <Wrench size={32} />
        </div>
        <h2 className="text-2xl font-bold text-stone-800">ลงทะเบียนช่างชุมชน</h2>
        <p className="text-stone-500 mt-2">เสนอตัวรับงานซ่อมแซมและบริการในราคามิตรภาพ</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">ชื่อช่าง / ชื่อร้าน</label>
          <input
            type="text"
            required
            className={inputClassName}
            placeholder="เช่น ช่างไข่, ร้านลุงดำการช่าง"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Expertise */}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">งานที่ถนัด / บริการ</label>
          <input
            type="text"
            required
            className={inputClassName}
            placeholder="เช่น ซ่อมประปา, ตัดต้นไม้, ซ่อมมอเตอร์ไซค์"
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
          />
        </div>

        {/* Price Description */}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">ราคาโดยประมาณ</label>
          <input
            type="text"
            required
            className={inputClassName}
            placeholder="เช่น เริ่มต้น 100 บาท, ประเมินหน้างาน"
            value={priceDescription}
            onChange={(e) => setPriceDescription(e.target.value)}
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">รายละเอียดเพิ่มเติม</label>
          <textarea
            required
            className={`${inputClassName} min-h-[100px]`}
            placeholder="อธิบายบริการเพิ่มเติม พื้นที่ที่รับงาน หรือเวลาทำการ..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Contact & Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">เบอร์โทรศัพท์ติดต่อ</label>
            <input
              type="text"
              required
              className={inputClassName}
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">พื้นที่ให้บริการ / ที่อยู่</label>
            <input
              type="text"
              required
              className={inputClassName}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>

        {/* Image */}
        <div>
           <label className="block text-sm font-medium text-stone-700 mb-1">รูปภาพประกอบ</label>
           <div className="border-2 border-dashed border-stone-200 rounded-xl p-6 flex flex-col items-center justify-center text-stone-400 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer bg-stone-50 relative overflow-hidden">
              {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                  <>
                    <ImageIcon size={48} className="mb-2 opacity-50"/>
                    <span className="text-sm">คลิกเพื่ออัปโหลดรูปโปรไฟล์หรือผลงาน</span>
                  </>
              )}
              <input
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer"
                accept="image/*"
                onChange={handleImageChange}
              />
           </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors disabled:opacity-50"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl font-medium text-white bg-stone-800 hover:bg-stone-900 transition-colors shadow-lg disabled:opacity-50"
          >
            {isSubmitting ? 'กำลังบันทึก...' : 'ลงทะเบียนช่าง'}
          </button>
        </div>
      </form>
    </div>
  );
};