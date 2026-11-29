/**
 * Faithandlifetech - Official Company Information & Office Addresses
 * Single source of truth for corporate addresses and map coordinates across the website.
 */

export const COMPANY_OFFICES = {
  malaysia: {
    id: 'malaysia-hq',
    label: 'Malaysia Headquarters',
    officeType: 'Corporate Headquarters',
    country: 'Malaysia',
    city: 'Kuala Lumpur',
    district: 'Kuala Lumpur',
    state: 'Wilayah Persekutuan Kuala Lumpur',
    pinCode: '50480',
    fullAddress:
      'Level 5 Unit 01, Mont Kiara Bayu Condominium, Mont Kiara, 50480 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur, Malaysia.',
    structured: {
      buildingNo: 'Level 5 Unit 01',
      locality: 'Mont Kiara Bayu Condominium',
      city: 'Kuala Lumpur',
      district: 'Kuala Lumpur',
      state: 'Wilayah Persekutuan Kuala Lumpur',
      pinCode: '50480',
      country: 'Malaysia',
    },
    coordinates: {
      lat: 3.1727885,
      lng: 101.6539895,
      zoom: 16,
      accuracyNote: 'Verified building location: Mont Kiara Bayu Condominium',
    },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Mont+Kiara+Bayu+Condominium,+Mont+Kiara,+50480+Kuala+Lumpur,+Malaysia',
    googleDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Mont+Kiara+Bayu+Condominium,+Mont+Kiara,+50480+Kuala+Lumpur,+Malaysia',
    badge: 'Headquarters • Kuala Lumpur, Malaysia',
  },
  india: {
    id: 'india-office',
    label: 'India Office',
    officeType: 'Operations & Delivery',
    country: 'India',
    city: 'Madurai',
    district: 'Madurai',
    state: 'Tamil Nadu',
    pinCode: '625011',
    fullAddress:
      '4691, Thendal Nagar, TNHB Colony, Madurai, Tamil Nadu 625011, India.',
    structured: {
      buildingNo: '4691',
      locality: 'Thendal Nagar, TNHB Colony',
      city: 'Madurai',
      district: 'Madurai',
      state: 'Tamil Nadu',
      pinCode: '625011',
      country: 'India',
    },
    coordinates: {
      lat: 9.9061287,
      lng: 78.1188954,
      zoom: 16,
      accuracyNote: 'Verified locality location: Thendal Nagar, TNHB Colony, Madurai',
    },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=4691,+Thendal+Nagar,+TNHB+Colony,+Madurai,+Tamil+Nadu+625011,+India',
    googleDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=4691,+Thendal+Nagar,+TNHB+Colony,+Madurai,+Tamil+Nadu+625011,+India',
    badge: 'Operations & Delivery • Tamil Nadu, India',
  },
}

export const STRUCTURED_ADDRESS_FIELDS = [
  { key: 'buildingNo', label: 'Building No:' },
  { key: 'locality', label: 'Locality:' },
  { key: 'city', label: 'City:' },
  { key: 'district', label: 'District:' },
  { key: 'state', label: 'State:' },
  { key: 'pinCode', label: 'PIN Code:' },
  { key: 'country', label: 'Country:' },
]

export const COMPANY_CONTACT = {
  email: 'reachus@faithandlifetech.com',
  phone: '+91 75300 64066',
  phoneDisplay: '+91 75300 64066',
  phoneTel: '+917530064066',
  whatsappUrl: 'https://wa.me/917530064066',
  website: 'https://www.faithandlifetech.com',
  websiteDisplay: 'www.faithandlifetech.com',
}
