import { useId } from "react";
import { FileText } from "lucide-react";
import FormInput from "../../../../../../shared/ui/components/forms/FormInput";

const DepartmentBasicInfo = ({ formData, setFormData }) => {
  const formId = useId();
  const nameInputId = `${formId}-department-name`;
  const descriptionInputId = `${formId}-department-description`;

  const inputClass =
    "w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-4 py-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) outline-none transition focus:border-(--tertiary) focus:ring-2 focus:ring-(--tertiary)/20";

  const labelClass = "mb-2 block text-sm font-medium text-(--text-secondary)";

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <FileText size={18} className="text-(--tertiary)" aria-hidden="true" />
        <h3 className="font-semibold text-(--text-primary)">
          Basic Information
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <FormInput
          id={nameInputId}
          label="Department Name"
          name="name"
          type="text"
          required
          maxLength={60}
          placeholder="e.g. Engineering"
          value={formData.name}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              name: e.target.value,
            }))
          }
          containerClassName=""
          labelClassName={labelClass}
          inputClassName={inputClass}
          requiredClassName="ml-1 text-(--danger)"
        />

        <div>
          <label htmlFor={descriptionInputId} className={labelClass}>
            Description
          </label>

          <textarea
            id={descriptionInputId}
            rows={3}
            maxLength={500}
            placeholder="Describe the department's purpose and responsibilities..."
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                description: e.target.value,
              }))
            }
            className={`${inputClass} resize-y`}
          />

          <p className="mt-1 text-right text-xs text-(--text-muted)">
            {formData.description.length}/500
          </p>
        </div>
      </div>
    </section>
  );
};

export default DepartmentBasicInfo;
