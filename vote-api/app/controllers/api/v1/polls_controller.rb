class Api::V1::PollsController < ApplicationController
  def index
    render json: Poll.all, include: :votes
  end

  def show
    poll = Poll.find(params[:id])
    render json: poll, include: :votes
  end
  
  def create
    poll = Poll.new(title: poll_params[:title])
    
    if poll.save
      # Create votes for each option provided
      if poll_params[:options].present?
        poll_params[:options].each do |option|
          poll.votes.create(option: option)
        end
      end
      
      render json: poll, include: :votes, status: :created
    else
      render json: { errors: poll.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def update
    poll = Poll.find(params[:id])
    
    if poll.update(title: poll_params[:title])
      # Handle options - first remove all existing votes
      poll.votes.destroy_all
      
      # Then create new votes for each option
      if poll_params[:options].present?
        poll_params[:options].each do |option|
          poll.votes.create(option: option)
        end
      end
      
      render json: poll, include: :votes
    else
      render json: { errors: poll.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def destroy
    poll = Poll.find(params[:id])
    if poll.destroy
      head :no_content
    else
      render json: { errors: poll.errors.full_messages }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotFound
    head :not_found
  end
  
  private
  
  def poll_params
    params.require(:poll).permit(:title, options: [])
  end
end
