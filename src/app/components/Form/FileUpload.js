import clsx from 'clsx';
import { useRef, useState } from 'react';
import { IcoClose } from '@/app/assets/icons';
import { Button } from '@/app/components/Button/Button';
import styles from '@/app/components/Form/FileUpload.module.css';

export function FileUpload({ placeholder = '파일을 업로드해주세요.', variant = 'default', test, id }) {
    const [file, setFile] = useState('');
    const fileInputRef = useRef(null);

    const handleFileChange = e => {
        const file = e.target.files?.[0];

        if (file) {
            setFile(file.name);
        } else {
            setFile('');
        }
    };

    const handleFileDelete = () => {
        setFile('');
        if (fileInputRef.current) {
            fileInputRef.current.value = ''; // input 값 초기화
        }
    };

    return (
        <div className={clsx(styles.UploadWrap, styles[variant])}>
            {!test && !file && (
                <>
                    <label htmlFor={id} className={styles.ButtonUpload}>
                        <Button type="button" size="xs" outline fullHeight>
                            파일 선택
                        </Button>
                    </label>
                    <input id={id} type="file" onChange={handleFileChange} className={styles.FileInput} ref={fileInputRef} />
                    <input placeholder={placeholder} value={file} readOnly className={styles.FileName} />
                </>
            )}
            {file && (
                <>
                    <span>{file}</span> <IcoClose className={styles.UploadClose} onClick={handleFileDelete} role="button" size="16" />
                </>
            )}
            {test && (
                <button className={styles.UploadedFile} type="button">
                    {test}
                </button>
            )}
        </div>
    );
}
