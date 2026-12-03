import {
  Component,
  DOCUMENT,
  ElementRef,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { ButtonComponent } from '../button/button';
import { IconComponent } from '../icon/icon';
import { MESSAGE_MAX_LENGTH, FeedbackFormService } from '../../services/feedback-form';
import {
  FEEDBACK_SUBJECT,
  FeedbackService,
  type FeedbackValues,
} from '../../services/feedback';

@Component({
  selector: 'app-feedback-dialog',
  imports: [ButtonComponent, IconComponent],
  providers: [FeedbackFormService],
  templateUrl: './feedback-dialog.html',
})
export class FeedbackDialogComponent {
  private readonly document = inject(DOCUMENT);
  private readonly dialogRef =
    viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly form = inject(FeedbackFormService);
  protected readonly feedbackService = inject(FeedbackService);
  protected readonly subject = FEEDBACK_SUBJECT;
  protected readonly maxLength = MESSAGE_MAX_LENGTH;

  readonly open = input(false);
  readonly closed = output<void>();

  constructor() {
    effect((onCleanup) => {
      const isOpen = this.open();
      const dialog = this.dialogRef().nativeElement;

      if (!isOpen) {
        if (dialog.open) dialog.close();
        return;
      }

      this.form.reset();

      if (!dialog.open) dialog.showModal();

      const previousOverflow = this.document.body.style.overflow;
      this.document.body.style.overflow = 'hidden';

      onCleanup(() => {
        this.document.body.style.overflow = previousOverflow;
        if (dialog.open) dialog.close();
      });
    });
  }

  protected close(): void {
    this.dialogRef().nativeElement.close();
  }

  protected handleClose(): void {
    if (this.open()) this.closed.emit();
  }

  protected handleBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef().nativeElement) this.close();
  }

  protected handleSubmit(event: Event): void {
    event.preventDefault();
    void this.form.submit();
  }

  protected update(field: keyof FeedbackValues, event: Event): void {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    this.form.setValue(field, target.value);
  }
}
