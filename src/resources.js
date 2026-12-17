const PHONE = { re: /^(\+94|0)\d{9}$/, msg: 'Use 0771234567 or +94771234567' };
const ROLES = ['admin', 'doctor', 'nurse', 'receptionist', 'lab', 'pharmacist', 'accountant'];

export const LABEL = { patients: 'full_name', doctors: 'full_name', departments: 'name' };

export const RES = {
  patients: {
    title: 'Patients',
    cols: [['full_name', 'Name'], ['nic', 'NIC'], ['gender', 'Gender'], ['phone', 'Phone'], ['dob', 'Date of birth']],
    fields: [
      { name: 'full_name', label: 'Full name', required: true, minLen: 2 },
      { name: 'nic', label: 'NIC', re: /^(\d{9}[VvXx]|\d{12})$/, msg: '9 digits + V, or 12 digits' },
      { name: 'dob', label: 'Date of birth', type: 'date', required: true, notFuture: true },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Female', 'Male', 'Other'], required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true, ...PHONE },
      { name: 'email', label: 'Email (for notifications)', type: 'email' },
      { name: 'address', label: 'Address', type: 'textarea' }
    ]
  },
  appointments: {
    title: 'Appointments',
    cols: [['patient_name', 'Patient'], ['doctor_name', 'Doctor'], ['appt_date', 'Date'], ['appt_time', 'Time'], ['status', 'Status']],
    fields: [
      { name: 'patient_id', label: 'Patient', type: 'select', lookup: 'patients', required: true },
      { name: 'doctor_id', label: 'Doctor', type: 'select', lookup: 'doctors', required: true },
      { name: 'appt_date', label: 'Date', type: 'date', required: true, notPast: true },
      { name: 'appt_time', label: 'Time', type: 'time', required: true },
      { name: 'reason', label: 'Reason', type: 'textarea' },
      { name: 'status', label: 'Status', type: 'select', options: ['scheduled', 'completed', 'cancelled'], def: 'scheduled', required: true }
    ],
    actions: [
      { label: 'Complete', patch: { status: 'completed' }, show: (r) => r.status === 'scheduled' },
      { label: 'Cancel', patch: { status: 'cancelled' }, show: (r) => r.status === 'scheduled' }
    ]
  },
  doctors: {
    title: 'Doctors',
    cols: [['full_name', 'Name'], ['specialization', 'Specialization'], ['department_name', 'Department'], ['phone', 'Phone'], ['schedule', 'Schedule']],
    fields: [
      { name: 'full_name', label: 'Full name', required: true, minLen: 2 },
      { name: 'specialization', label: 'Specialization', required: true, minLen: 2 },
      { name: 'department_id', label: 'Department', type: 'select', lookup: 'departments' },
      { name: 'phone', label: 'Phone', type: 'tel', required: true, ...PHONE },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'schedule', label: 'Schedule (e.g. Mon-Fri 9am-1pm)' }
    ]
  },
  departments: {
    title: 'Departments',
    cols: [['name', 'Name'], ['description', 'Description']],
    fields: [
      { name: 'name', label: 'Name', required: true, minLen: 2 },
      { name: 'description', label: 'Description', type: 'textarea' }
    ]
  },
  medical_records: {
    title: 'Medical Records',
    cols: [['patient_name', 'Patient'], ['doctor_name', 'Doctor'], ['diagnosis', 'Diagnosis'], ['created_at', 'Created']],
    fields: [
      { name: 'patient_id', label: 'Patient', type: 'select', lookup: 'patients', required: true },
      { name: 'doctor_id', label: 'Doctor', type: 'select', lookup: 'doctors' },
      { name: 'diagnosis', label: 'Diagnosis', required: true, minLen: 2 },
      { name: 'prescription', label: 'Prescription', type: 'textarea' },
      { name: 'treatment', label: 'Treatment notes', type: 'textarea' }
    ]
  },
  lab_tests: {
    title: 'Laboratory',
    cols: [['patient_name', 'Patient'], ['test_name', 'Test'], ['status', 'Status'], ['result', 'Result']],
    fields: [
      { name: 'patient_id', label: 'Patient', type: 'select', lookup: 'patients', required: true },
      { name: 'test_name', label: 'Test name', required: true, minLen: 2 },
      { name: 'status', label: 'Status', type: 'select', options: ['pending', 'collected', 'completed'], def: 'pending', required: true },
      { name: 'result', label: 'Result', type: 'textarea' }
    ],
    actions: [{ label: 'Sample collected', patch: { status: 'collected' }, show: (r) => r.status === 'pending' }]
  },
  medicines: {
    title: 'Pharmacy',
    cols: [['name', 'Medicine'], ['stock', 'Stock'], ['unit_price', 'Unit price'], ['expiry', 'Expiry']],
    fields: [
      { name: 'name', label: 'Medicine name', required: true, minLen: 2 },
      { name: 'stock', label: 'Stock quantity', type: 'number', min: 0, required: true },
      { name: 'unit_price', label: 'Unit price (Rs.)', type: 'number', min: 0, required: true },
      { name: 'expiry', label: 'Expiry date', type: 'date' }
    ]
  },
  invoices: {
    title: 'Billing',
    cols: [['patient_name', 'Patient'], ['category', 'Category'], ['amount', 'Amount'], ['status', 'Status'], ['method', 'Method']],
    fields: [
      { name: 'patient_id', label: 'Patient', type: 'select', lookup: 'patients', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Consultation', 'Laboratory', 'Pharmacy', 'Admission'], required: true },
      { name: 'amount', label: 'Amount (Rs.)', type: 'number', min: 0.01, required: true },
      { name: 'description', label: 'Description' },
      { name: 'status', label: 'Status', type: 'select', options: ['unpaid', 'paid'], def: 'unpaid', required: true },
      { name: 'method', label: 'Payment method', type: 'select', options: ['cash', 'card', 'online'] }
    ],
    actions: [
      { label: 'Paid: cash', patch: { status: 'paid', method: 'cash' }, show: (r) => r.status === 'unpaid' },
      { label: 'Paid: card', patch: { status: 'paid', method: 'card' }, show: (r) => r.status === 'unpaid' }
    ]
  },
  employees: {
    title: 'Staff',
    cols: [['full_name', 'Name'], ['job_title', 'Job title'], ['department_name', 'Department'], ['phone', 'Phone'], ['hire_date', 'Hired']],
    fields: [
      { name: 'full_name', label: 'Full name', required: true, minLen: 2 },
      { name: 'job_title', label: 'Job title', required: true, minLen: 2 },
      { name: 'department_id', label: 'Department', type: 'select', lookup: 'departments' },
      { name: 'phone', label: 'Phone', type: 'tel', required: true, ...PHONE },
      { name: 'hire_date', label: 'Hire date', type: 'date', required: true, notFuture: true }
    ]
  },
  users: {
    title: 'System Users',
    noEdit: true,
    cols: [['name', 'Name'], ['email', 'Email'], ['role', 'Role']],
    fields: [
      { name: 'name', label: 'Full name', required: true, minLen: 2 },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true, re: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/, msg: 'Min 8 characters with a letter and a number' },
      { name: 'role', label: 'Role', type: 'select', options: ROLES, required: true }
    ]
  }
};

export function validate(fields, v, orig = {}) {
  const e = {};
  const today = new Date().toLocaleDateString('en-CA');
  for (const f of fields) {
    const val = String(v[f.name] ?? '').trim();
    if (!val) {
      if (f.required) e[f.name] = 'Required';
      continue;
    }
    if (f.minLen && val.length < f.minLen) e[f.name] = `At least ${f.minLen} characters`;
    else if (f.re && !f.re.test(val)) e[f.name] = f.msg || 'Invalid format';
    else if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(val)) e[f.name] = 'Invalid email';
    else if (f.type === 'number' && (isNaN(val) || Number(val) < (f.min ?? -Infinity))) e[f.name] = `Enter a number ${f.min ?? 0} or more`;
    else if (f.notFuture && val > today) e[f.name] = 'Cannot be in the future';
    else if (f.notPast && val < today && val !== orig[f.name]) e[f.name] = 'Cannot be in the past';
  }
  return e;
}